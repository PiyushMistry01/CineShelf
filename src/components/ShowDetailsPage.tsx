import { useState, useEffect } from "react"
import { useParams, Link } from "react-router-dom"
import { ArrowLeft, Loader2, Star, Plus, Check } from "lucide-react"
import { getShowDetailsApi, type ShowDetails } from "../api/movieApi"
import { UseAppDispatch, UseAppSelector } from "../app/hooks"
import { addWatchlistItem } from "../features/watchlist/watchlistSlice"
import { getStoredUser } from "../utils/authUser"

export default function ShowDetailsPage() {
  const { id } = useParams<{ id: string }>()

  const [show, setShow] = useState<ShowDetails | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const dispatch = UseAppDispatch()
  const targetShowId = Number(show?.id ?? id)
  const isInWatchlist = UseAppSelector((state) =>
    state.watchlist.items.some((item) => item.showId === targetShowId)
  )

  useEffect(() => {
    if (!id) {
      setError("Invalid show ID.")
      setLoading(false)
      return
    }

    let cancelled = false
    setLoading(true)
    setError(null)

    async function loadDetails() {
      try {
        const data = await getShowDetailsApi(id!)
        if (!cancelled) {
          setShow(data)
        }
      } catch {
        if (!cancelled) {
          setError("Show details load nahi ho payi.")
        }
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }

    loadDetails()

    return () => {
      cancelled = true
    }
  }, [id])

  const user = getStoredUser()

  return (
    <div className="space-y-6">
      <Link
        to="/search"
        className="inline-flex items-center gap-2 text-sm text-violet-400 hover:text-violet-300 transition"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Home
      </Link>

      {loading && (
        <div className="flex items-center gap-2 text-sm text-violet-400 py-8">
          <Loader2 className="w-4 h-4 animate-spin" />
          <span>Loading show details...</span>
        </div>
      )}

      {error && (
        <div className="rounded-xl border border-rose-900/60 bg-rose-950/30 p-4 text-sm text-rose-400">
          {error}
        </div>
      )}

      {!loading && !error && show && (
        <article className="grid grid-cols-1 md:grid-cols-3 gap-6 rounded-2xl border border-zinc-600 bg-zinc-900/70 p-5 sm:p-6">
          <div className="md:col-span-1">
            <img
              src={show.posterUrl}
              alt={show.title}
              className="w-full max-w-xs p-1 mx-auto md:max-w-none rounded-xl object-cover border-3 border-violet-500 bg-zinc-900"
            />
          </div>

          <div className="md:col-span-2 flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
                <span className="px-2.5 py-1 rounded-md bg-zinc-800 text-zinc-200">
                  {show.year}
                </span>
                {show.status && (
                  <span className="px-2.5 py-1 rounded-md bg-zinc-800 text-zinc-300">
                    {show.status}
                  </span>
                )}
                {show.language && (
                  <span className="px-2.5 py-1 rounded-md bg-zinc-800 text-zinc-300">
                    {show.language}
                  </span>
                )}
                {show.rating !== null && show.rating !== undefined && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-violet-400/15 text-violet-400 font-medium">
                    <Star className="w-3.5 h-3.5 fill-violet-400" />
                    {show.rating}
                  </span>
                )}
              </div>

              <h2 className="text-2xl sm:text-3xl font-bold text-zinc-100">
                {show.title}
              </h2>

              <div className="flex flex-wrap gap-2">
                  <span
                    key={show.genres}
                    className="text-xs px-2.5 py-1 rounded-full border border-zinc-700 bg-zinc-950 text-zinc-300"
                  >
                    {show.genres}
                  </span>
              </div>

              <p className="text-sm leading-relaxed text-zinc-300 pt-2">
                {show.summary}
              </p>

              <div className="pt-2">
                <button
                  type="button"
                  disabled={isInWatchlist}
                  onClick={() =>
                    dispatch(
                      addWatchlistItem({
                        userId:user?.id,
                        showId: Number(show.id),
                        title: show.title,
                        year:show.year,
                        genre:show.genres,
                        posterUrl: show.posterUrl || null,
                        status: "Plan to Watch",
                      })
                    )
                  }
                  className={`inline-flex items-center gap-2 text-sm font-medium px-4 py-2 rounded-xl transition cursor-pointer ${
                    isInWatchlist
                      ? "bg-emerald-200 text-emerald-800 border border-emerald-800 cursor-default"
                      : "bg-violet-400 text-zinc-900 hover:bg-violet-300"
                  }`}
                >
                  {isInWatchlist ? (
                    <>
                      <Check className="w-4 h-4" />
                      Added to Watchlist
                    </>
                  ) : (
                    <>
                      <Plus className="w-4 h-4" />
                      Add to Watchlist
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </article>
      )}
    </div>
  )
}