const express = require("express");
const { z } = require("zod");
const { Product } = require("../models/Product");
const { requireAuth, requireRole } = require("../middleware/auth");

const productRouter = express.Router();

productRouter.get("/", async (req, res, next) => {
  try {
    const products = await Product.find({ active: true }).sort({ createdAt: -1 }).lean();
    res.json({ products });
  } catch (err) {
    next(err);
  }
});

productRouter.get("/:id", async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id).lean();
    if (!product || !product.active) return res.status(404).json({ error: "Not found" });
    res.json({ product });
  } catch (err) {
    next(err);
  }
});

const createSchema = z.object({
  title: z.string().min(1).max(200),
  description: z.string().optional(),
  price: z.number().nonnegative(),
  imageUrl: z.string().url().optional().or(z.literal("")),
  stock: z.number().int().nonnegative().optional(),
  active: z.boolean().optional(),
});

productRouter.post("/", requireAuth, requireRole("admin"), async (req, res, next) => {
  try {
    const data = createSchema.parse(req.body);
    const product = await Product.create({
      title: data.title,
      description: data.description || "",
      price: data.price,
      imageUrl: data.imageUrl || "",
      stock: data.stock ?? 0,
      active: data.active ?? true,
    });
    res.status(201).json({ product });
  } catch (err) {
    if (err?.name === "ZodError") return res.status(400).json({ error: "Invalid input", details: err.issues });
    return next(err);
  }
});

module.exports = { productRouter };

