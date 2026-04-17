const express = require("express");
const { z } = require("zod");
const { requireAuth, requireRole } = require("../middleware/auth");
const { Order } = require("../models/Order");
const { Product } = require("../models/Product");

const orderRouter = express.Router();

orderRouter.get("/mine", requireAuth, async (req, res, next) => {
  try {
    const orders = await Order.find({ userId: req.user.id }).sort({ createdAt: -1 }).lean();
    res.json({ orders });
  } catch (err) {
    next(err);
  }
});

orderRouter.get("/", requireAuth, requireRole("admin"), async (req, res, next) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 }).lean();
    res.json({ orders });
  } catch (err) {
    next(err);
  }
});

const createSchema = z.object({
  items: z
    .array(
      z.object({
        productId: z.string().min(1),
        quantity: z.number().int().min(1),
      })
    )
    .min(1),
  shippingAddress: z
    .object({
      line1: z.string().optional(),
      city: z.string().optional(),
      state: z.string().optional(),
      postalCode: z.string().optional(),
      country: z.string().optional(),
    })
    .optional(),
});

orderRouter.post("/", requireAuth, async (req, res, next) => {
  try {
    const data = createSchema.parse(req.body);
    const productIds = data.items.map((i) => i.productId);
    const products = await Product.find({ _id: { $in: productIds }, active: true }).lean();
    const productById = new Map(products.map((p) => [String(p._id), p]));

    const items = [];
    let total = 0;
    for (const i of data.items) {
      const p = productById.get(i.productId);
      if (!p) return res.status(400).json({ error: "Invalid product in cart" });
      const lineTotal = p.price * i.quantity;
      total += lineTotal;
      items.push({ productId: p._id, title: p.title, price: p.price, quantity: i.quantity });
    }

    const order = await Order.create({
      userId: req.user.id,
      items,
      total,
      shippingAddress: {
        line1: data.shippingAddress?.line1 || "",
        city: data.shippingAddress?.city || "",
        state: data.shippingAddress?.state || "",
        postalCode: data.shippingAddress?.postalCode || "",
        country: data.shippingAddress?.country || "",
      },
    });

    res.status(201).json({ order });
  } catch (err) {
    if (err?.name === "ZodError") return res.status(400).json({ error: "Invalid input", details: err.issues });
    return next(err);
  }
});

module.exports = { orderRouter };

