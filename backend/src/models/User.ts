import mongoose, { Schema, type InferSchemaType } from "mongoose"

const userSchema = new Schema(
  {
    username: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      minlength: 4,
    },
    password: {
      type: String,
      required: true,
      minlength: 8,
    },
  },
  {
    timestamps: true,
  }
)

export type UserDoc = InferSchemaType<typeof userSchema>

export const User = mongoose.model("User", userSchema)