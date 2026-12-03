import { Router } from "express"
import { User } from "../models/User.js"

const router = Router()

// POST /api/auth/signup — naya user account banana
router.post("/signup", async (req, res) => {
  try {
    const username = String(req.body.username ?? "").trim()
    const password = String(req.body.password ?? "")

    if (username.length < 4 || password.length < 8) {
      res.status(400).json({
        message: "Username must be at least 4 chars and password at least 8 chars",
      })
      return
    }

    const existing = await User.findOne({ username })
    if (existing) {
      res.status(409).json({ message: "Username already taken" })
      return
    }

    const created = await User.create({ username, password })

    res.status(201).json({
      message: "Account created",
      user: {
        id: created._id,
        username: created.username,
      },
    })
  } catch (err) {
    res.status(500).json({ message: "Failed to sign up", error: err })
  }
})

// POST /api/auth/login — existing user ko login karana
router.post("/login", async (req, res) => {
  try {
    const username = String(req.body.username ?? "").trim()
    const password = String(req.body.password ?? "")

    if (!username || !password) {
      res.status(400).json({ message: "Username and password are required" })
      return
    }

    const user = await User.findOne({ username })
    if (!user || user.password !== password) {
      res.status(401).json({ message: "Invalid username or password" })
      return
    }

    res.json({
      message: "Logged in successfully",
      user: {
        id: user._id,
        username: user.username,
      },
    })
  } catch (err) {
    res.status(500).json({ message: "Failed to log in", error: err })
  }
})

export default router