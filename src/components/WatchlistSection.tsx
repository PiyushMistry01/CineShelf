import { useEffect } from "react"
import { Trash2, Star, BookmarkCheck } from "lucide-react"
import { UseAppDispatch, UseAppSelector } from "../app/hooks"
import {
  setStatusFilter,
  fetchWatchlist,
  updateWatchlistItem,
  deleteWatchlistItem,
  type StatusFilter,
} from "../features/watchlist/watchlistSlice"
import type { WatchStatus } from "../api/watchlistApi"
import { Link,useNavigate } from "react-router-dom"
import { getStoredUser } from "../utils/authUser"

const FILTER_TABS: { label: string; value: StatusFilter }[] = [
  { label: "All", value: "All" },
  { label: "Plan to Watch", value: "Plan to Watch" },
  { label: "Watching", value: "Watching" },
  { label: "Completed", value: "Completed" },
]

export default function WatchlistSection() {
  const dispatch = UseAppDispatch()
  const { items, statusFilter, loading, error } = UseAppSelector(
    (state) => state.watchlist
  )

  const user = getStoredUser()
  const navigate = useNavigate()

  useEffect(() => {
    if (!user?.id) {
      navigate("/login")
      return
  }

  dispatch(fetchWatchlist(user.id))
}, [dispatch, user?.id, navigate])

  const filteredItems =
    statusFilter === "All"
      ? items
      : items.filter((movie) => movie.status === statusFilter)    

  return (
    <section className="mt-8 rounded-2xl border border-zinc-700 bg-zinc-800/70 p-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-600 pb-4">
        <div className="flex items-center gap-2">
          <BookmarkCheck className="w-5 h-5 text-violet-400" />
          <h2 className="text-lg font-semibold text-zinc-200">
            My Watchlist ({filteredItems.length})
          </h2>
        </div>

        <div className="flex flex-wrap gap-1">
          {FILTER_TABS.map((tab) => {
            const active = statusFilter === tab.value
            return (
              <button
                key={tab.value}
                type="button"
                onClick={() => dispatch(setStatusFilter(tab.value))}
                className={`text-sm font-medium px-3 py-1.5 rounded-lg transition cursor-pointer ${
                  active
                    ? "bg-violet-400 text-zinc-900"
                    : "bg-zinc-900 text-zinc-300 border border-zinc-800 hover:border-zinc-600"
                }`}
              >
                {tab.label}
              </button>
            )
          })}
        </div>
      </div>

      {loading && (
        <p className="text-sm text-zinc-400 mt-6">Loading watchlist...</p>
      )}

      {!loading && error && (
        <p className="text-sm text-rose-400 mt-6">{error}</p>
      )}

      {!loading && !error && filteredItems.length === 0 ? (
        <p className="text-sm text-zinc-400 mt-6">
          Nothing yet! Add something...
        </p>
      ) : (
        !loading &&
        !error && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-5">
            {filteredItems.map((movie) => (
              <div
                key={movie._id}
                className="flex gap-3.5 rounded-xl border border-zinc-700 bg-zinc-900/80 p-3.5"
              >
                <Link to={`/show/${movie.showId}`} className="shrink-0">
                  <img
                    src={movie.posterUrl ?? ""}
                    alt={movie.title}
                    className="w-20 h-28 object-cover rounded-lg shrink-0 bg-zinc-800 border-3 border-violet-500"
                  />
                </Link>

                <div className="flex flex-col justify-between flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <Link
                        to={`/show/${movie.showId}`}
                        className="font-semibold text-sm text-zinc-100 hover:text-violet-400 transition block truncate"
                      >
                        <h3 className="font-semibold text-sm text-zinc-100 truncate">
                          {movie.title}
                        </h3>
                      </Link>
                      <p className="text-xs text-zinc-200 mt-0.5">
                        {movie.year} • {movie.genre}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => dispatch(deleteWatchlistItem(movie._id))}
                      aria-label={`Remove ${movie.title}`}
                      className="p-1.5 rounded-lg text-zinc-400 hover:text-rose-400 hover:bg-zinc-800 transition cursor-pointer"
                    >
                      <Trash2 className="w-4 h-5" />
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 mt-3">
                    <select
                      value={movie.status}
                      onChange={(e) =>
                        dispatch(
                          updateWatchlistItem({
                            id: movie._id,
                            updates: { status: e.target.value as WatchStatus },
                          })
                        )
                      }
                      className="text-xs bg-zinc-800 text-zinc-200 border border-zinc-700 rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-violet-400"
                    >
                      <option value="Plan to Watch">Plan to Watch</option>
                      <option value="Watching">Watching</option>
                      <option value="Completed">Completed</option>
                    </select>

                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((star) => {
                        const filled = (movie.rating ?? 0) >= star
                        return (
                          <button
                            key={star}
                            type="button"
                            onClick={() =>
                              dispatch(
                                updateWatchlistItem({
                                  id: movie._id,
                                  updates: { rating: star },
                                })
                              )
                            }
                            className="p-0.5 cursor-pointer"
                          >
                            <Star
                              className={`w-4 h-4 ${
                                filled
                                  ? "fill-violet-400 text-violet-400"
                                  : "text-zinc-600"
                              }`}
                            />
                          </button>
                        )
                      })}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )
      )}
    </section>
  )
}