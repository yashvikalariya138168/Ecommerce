const express = require("express");
const bcrypt = require("bcryptjs");
const { z } = require("zod");

const { requireAuth, requireRole } = require("../middleware/auth");
const { User } = require("../models/User");
const { Product } = require("../models/Product");
const { Order } = require("../models/Order");

const adminRouter = express.Router();

const createAdminSchema = z.object({
  name: z.string().min(1).max(100),
  email: z.string().email(),
  password: z.string().min(6).max(100),
});

// Bootstrap-friendly admin creation:
// - If no admins exist yet, anyone can create the first admin.
// - Otherwise, only an authenticated admin can create more admins.
adminRouter.post("/create-admin", async (req, res, next) => {
  try {
    const adminCount = await User.countDocuments({ role: "admin" });
    if (adminCount > 0) {
      // defer auth to middleware checks
      return res.status(403).json({ error: "Admin already exists. Create admins from an admin session." });
    }

    const data = createAdminSchema.parse(req.body);
    const existing = await User.findOne({ email: data.email });
    if (existing) return res.status(409).json({ error: "Email already in use" });

    const passwordHash = await bcrypt.hash(data.password, 10);
    const user = await User.create({
      name: data.name,
      email: data.email,
      passwordHash,
      role: "admin",
    });

    res.status(201).json({ user: { id: String(user._id), name: user.name, email: user.email, role: user.role } });
  } catch (err) {
    if (err?.name === "ZodError") return res.status(400).json({ error: "Invalid input", details: err.issues });
    return next(err);
  }
});

adminRouter.use(requireAuth, requireRole("admin"));

adminRouter.get("/stats", async (req, res, next) => {
  try {
    const [users, products, orders] = await Promise.all([
      User.countDocuments(),
      Product.countDocuments(),
      Order.countDocuments(),
    ]);
    res.json({ users, products, orders });
  } catch (err) {
    next(err);
  }
});

adminRouter.get("/users", async (req, res, next) => {
  try {
    const users = await User.find().select("_id name email role createdAt").sort({ createdAt: -1 }).lean();
    res.json({ users: users.map((u) => ({ ...u, id: String(u._id) })) });
  } catch (err) {
    next(err);
  }
});

adminRouter.post("/seed-products", async (req, res, next) => {
  try {
    const existing = await Product.countDocuments();
    if (existing > 0) return res.status(409).json({ error: "Products already exist" });

    await Product.insertMany([
      { title: "Wireless Earbuds", description: "Bluetooth earbuds with charging case", price: 1499, stock: 25, active: true },
      { title: "Smart Watch", description: "Fitness tracking and notifications", price: 2999, stock: 15, active: true },
      { title: "Backpack", description: "Water-resistant laptop backpack", price: 999, stock: 40, active: true },
      { title: "Gaming Mouse", description: "RGB mouse with adjustable DPI", price: 799, stock: 30, active: true },
      { title: "Desk Lamp", description: "LED lamp with brightness levels", price: 599, stock: 20, active: true },
    ]);

    res.json({ ok: true });
  } catch (err) {
    next(err);
  }
});

module.exports = { adminRouter };

