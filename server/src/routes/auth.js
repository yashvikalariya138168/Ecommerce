const express = require("express");
const bcrypt = require("bcryptjs");
const { z } = require("zod");

const { User } = require("../models/User");
const {
  signAccessToken,
  signRefreshToken,
  verifyRefreshToken,
  setAuthCookies,
  clearAuthCookies,
} = require("../lib/jwt");
const { requireAuth } = require("../middleware/auth");

const authRouter = express.Router();

const registerSchema = z.object({
  name: z.string().min(1).max(100),
  email: z.string().email(),
  password: z.string().min(6).max(100),
});

authRouter.post("/register", async (req, res, next) => {
  try {
    const data = registerSchema.parse(req.body);
    const existing = await User.findOne({ email: data.email });
    if (existing) return res.status(409).json({ error: "Email already in use" });

    const passwordHash = await bcrypt.hash(data.password, 10);
    const user = await User.create({
      name: data.name,
      email: data.email,
      passwordHash,
      role: "client",
    });

    const payload = { sub: String(user._id), role: user.role };
    setAuthCookies(res, {
      accessToken: signAccessToken(payload),
      refreshToken: signRefreshToken(payload),
    });

    res.json({ user: { id: String(user._id), name: user.name, email: user.email, role: user.role } });
  } catch (err) {
    if (err?.name === "ZodError") return res.status(400).json({ error: "Invalid input", details: err.issues });
    return next(err);
  }
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

authRouter.post("/login", async (req, res, next) => {
  try {
    const data = loginSchema.parse(req.body);
    const user = await User.findOne({ email: data.email });
    if (!user) return res.status(401).json({ error: "Invalid credentials" });

    const ok = await bcrypt.compare(data.password, user.passwordHash);
    if (!ok) return res.status(401).json({ error: "Invalid credentials" });

    const payload = { sub: String(user._id), role: user.role };
    setAuthCookies(res, {
      accessToken: signAccessToken(payload),
      refreshToken: signRefreshToken(payload),
    });

    res.json({ user: { id: String(user._id), name: user.name, email: user.email, role: user.role } });
  } catch (err) {
    if (err?.name === "ZodError") return res.status(400).json({ error: "Invalid input", details: err.issues });
    return next(err);
  }
});

authRouter.post("/logout", (req, res) => {
  clearAuthCookies(res);
  res.json({ ok: true });
});

authRouter.get("/me", requireAuth, (req, res) => {
  res.json({ user: req.user });
});

authRouter.post("/refresh", async (req, res) => {
  try {
    const token = req.cookies?.refresh_token;
    if (!token) return res.status(401).json({ error: "Unauthorized" });

    const decoded = verifyRefreshToken(token);
    const payload = { sub: decoded.sub, role: decoded.role };

    setAuthCookies(res, {
      accessToken: signAccessToken(payload),
      refreshToken: signRefreshToken(payload),
    });

    res.json({ ok: true });
  } catch {
    return res.status(401).json({ error: "Unauthorized" });
  }
});

module.exports = { authRouter };

