import mongoose, { Schema, type InferSchemaType } from "mongoose"

const WATCH_STATUSES = ["Plan to Watch", "Watching", "Completed"] as const

const watchlistItemSchema = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    showId: {
      type: Number,
      required: true,
      unique: true,
      index: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    posterUrl: {
      type: String,
      default: null,
    },
    rating: {
      type: Number,
      default: null,
      min: 1,
      max: 10,
    },
    status: {
      type: String,
      enum: WATCH_STATUSES,
      default: "Plan to Watch",
    },
    year: {
      type: String,
      default: "",
    },
    genre: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
)

watchlistItemSchema.index({ userId: 1, showId: 1 }, { unique: true })

export type WatchlistItemDoc = InferSchemaType<typeof watchlistItemSchema>

export const WatchlistItem = mongoose.model("WatchlistItem", watchlistItemSchema)