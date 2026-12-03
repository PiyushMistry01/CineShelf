import { Router } from "express"
import mongoose from "mongoose"
import { WatchlistItem } from "../models/WatchlistItem.js"

const router = Router()

router.get("/", async (req, res) => {
  try {
    const userId = String(req.query.userId ?? "").trim()
    if (!userId) {
      res.status(400).json({ message: "userId is required" })
      return
    }

    if (!mongoose.Types.ObjectId.isValid(userId)) {
      res.status(400).json({ message: "Invalid userId" })
      return
    }

    const items = await WatchlistItem.find({ userId }).sort({ createdAt: -1 })
    res.json(items)
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch watchlist", error: err })
  }
})

router.post("/", async (req, res) => {
  try {
    const { userId, showId, title, posterUrl, rating, status, year, genre } =
      req.body

    if (!userId || !mongoose.Types.ObjectId.isValid(String(userId))) {
      res.status(400).json({ message: "Valid userId is required" })
      return
    }

    const existing = await WatchlistItem.findOne({ userId, showId })
    if (existing) {
      res.status(409).json({ message: "Show is already in watchlist" })
      return
    }

    const created = await WatchlistItem.create({
      userId,
      showId,
      title,
      posterUrl: posterUrl ?? null,
      year: year ?? "",
      genre: genre ?? "",
      rating: rating ?? null,
      status: status ?? "Plan to Watch",
    })

    res.status(201).json(created)
  } catch (err: any) {
    if (err?.code === 11000) {
      res.status(409).json({ message: "Show is already in watchlist" })
      return
    }
    res.status(400).json({ message: "Failed to add item", error: err })
  }
})

// PATCH /api/watchlist/:id — status ya rating update karna
router.patch("/:id", async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      res.status(400).json({ message: "Invalid watchlist item id" })
      return
    }

    const { status, rating } = req.body
    const updates: { status?: string; rating?: number | null } = {}

    if (status !== undefined) {
      updates.status = status
    }

    if (rating !== undefined) {
      updates.rating = rating
    }

    const updated = await WatchlistItem.findByIdAndUpdate(
      req.params.id,
      updates,
      { new: true, runValidators: true }
      //new item banayega aur validators like rating between 1-10 check karega
    )

    if (!updated) {
      res.status(404).json({ message: "Watchlist item not found" })
      return
    }

    res.json(updated)
  } catch (err) {
    res.status(400).json({ message: "Failed to update item", error: err })
  }
})

router.delete("/:id", async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      res.status(400).json({ message: "Invalid watchlist item id" })
      return
    }

    const deleted = await WatchlistItem.findByIdAndDelete(req.params.id)

    if (!deleted) {
      res.status(404).json({ message: "Watchlist item not found" })
      return
    }

    res.json({ message: "Removed from watchlist", id: req.params.id })
  } catch (err) {
    res.status(400).json({ message: "Failed to delete item", error: err })
  }
})

export default router