import "dotenv/config"
import cors from "cors"
import express from "express"
import { connectDB } from "./config/db.js"
import watchlistRoutes from "./routes/watchlistRoutes.js"
import authRoutes from "./routes/authRoutes.js"

const app = express()
const port = Number(process.env.PORT) || 5000

const allowedOrigins = (process.env.CLIENT_URL || "http://localhost:5173")
  .split(",")
  .map((origin) => {
    const trimmed = origin.trim()
    const mdMatch = trimmed.match(/\((https?:\/\/[^)]+)\)/)
    return (mdMatch?.[1] ?? trimmed).replace(/\/+$/, "")
  })
  .filter(Boolean)

app.use(
  cors({
    origin: (origin, callback) => {
      // Non-browser requests (Postman / curl) mein origin undefined ho sakta hai
      if (!origin) return callback(null, true)

      const cleanedOrigin = origin.replace(/\/+$/, "")
      const isAllowed =
        allowedOrigins.includes(cleanedOrigin) ||
        /^https:\/\/[a-z0-9-]+-piyush-mistry69s-projects\.vercel\.app$/i.test(
          cleanedOrigin
        )

      if (isAllowed) {
        return callback(null, true)
      }

      return callback(new Error("Not allowed by CORS"))
    },
  })
)
app.use(express.json())
//app.use(express.json()) basically incoming JSON string ko JavaScript object mein convert karke req.body mein daal deta hai, taaki aap apne route handlers mein directly req.body ki properties access kar sakein.

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", service: "cineshelf-backend" })
})

app.use("/api/auth", authRoutes)
//Jab bhi /api/auth/... se shuru hone wali koi request aati hai, toh Express use authRoutes router ko bhej deta hai.
app.use("/api/watchlist",watchlistRoutes)

async function startServer(): Promise<void> {
  try {
    await connectDB()
    app.listen(port, () => {
      console.log(`Server running on http://localhost:${port}`)
    })
  } catch (err) {
    console.error("Failed to start server:", err)
    process.exit(1)
  }
}

startServer()