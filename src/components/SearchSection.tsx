import { useEffect, useState, useMemo } from "react"
import type { SearchMovieResult } from "../types/movie"
import { UseAppDispatch, UseAppSelector } from "../app/hooks"
import { searchShowsApi } from "../api/movieApi"
import { Search, Plus, Check, Loader2 } from "lucide-react"
import { addWatchlistItem } from "../features/watchlist/watchlistSlice"
import { Link, useNavigate } from "react-router-dom"
import WatchlistSection from "./WatchlistSection"
import { getStoredUser } from "../utils/authUser"

export default function SearchSection() {
  const [query, setQuery] = useState("")
  const [results, setResults] = useState<SearchMovieResult[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const dispatch = UseAppDispatch()
  const watchlistItems = UseAppSelector((state) => state.watchlist.items)

  const navigate = useNavigate()

  const savedIds = useMemo(() => {
    return new Set(watchlistItems.map((item) => item.showId))
  }, [watchlistItems])

  useEffect(() => {
    const trimmed = query.trim()

    if (!trimmed) {
      setResults([])
      setError(null)
      setLoading(false)
      return
    }

    let cancelled = false
    setLoading(true)
    setError(null)

    const timerId = setTimeout(async () => {
      try {
        const data = await searchShowsApi(trimmed)
        if (!cancelled) {
          setResults(data)
        }
      } catch {
        if (!cancelled) {
          setError("Search Fetch failed")
        }
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }, 400)

    return () => {
      clearTimeout(timerId)
      cancelled = true
    }
  }, [query])

  const user = getStoredUser()
    if (!user?.id) {
      const confirmed = window.confirm("No user logged in. Go to login page")
      if(confirmed){
        navigate('/')
      }
      return
    }

  return (
    <>
      <section className="rounded-2xl border border-zinc-700 bg-zinc-800/70 p-5 my-3 mx-2">
        <div className="relative">
          <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search movies or shows (e.g. The Mentalist, Breaking Bad)..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-zinc-900 border border-zinc-700 text-zinc-200 placeholder-zinc-500 focus:outline-none focus:border-violet-500"
          />
        </div>

        {loading && (
          <div className="flex items-center gap-2 text-sm text-violet-400 mt-4">
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>Searching...</span>
          </div>
        )}

        {error && <p className="text-sm text-rose-400 mt-4">{error}</p>}

        {!loading && !error && results.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mt-5">
            {results.slice(0, 6).map((show) => {
              const showNumericId = Number(show.externalId)
              const alreadyAdded = savedIds.has(showNumericId)

              return (
                <div
                  key={show.externalId}
                  className="flex gap-3 rounded-xl border border-zinc-700 bg-zinc-900/80 p-3"
                >
                  <Link to={`/show/${show.externalId}`} className="shrink-0">
                    <img
                      src={show.posterUrl}
                      alt={show.title}
                      className="w-16 h-24 object-cover rounded-lg shrink-0 bg-zinc-700 border-2 border-violet-500"
                    />
                  </Link>

                  <div className="flex flex-col justify-between min-w-0 flex-1">
                    <div>
                      <Link
                        to={`/show/${show.externalId}`}
                        className="font-semibold text-sm text-zinc-200 hover:text-violet-500 transition block truncate"
                      >
                        <h3 className="font-semibold text-sm text-zinc-200 truncate">
                          {show.title}
                        </h3>
                      </Link>
                      <p className="text-xs text-zinc-400 mt-0.5">
                        {show.year} • {show.genre}
                      </p>
                    </div>

                    <button
                      type="button"
                      disabled={alreadyAdded}
                      onClick={() =>
                        dispatch(
                          addWatchlistItem({
                            userId:user.id,
                            showId: showNumericId,
                            title: show.title,
                            year: show.year,
                            genre: show.genre,
                            posterUrl: show.posterUrl || null,
                            //rating, aur status ko humne unke db model mai default values diye hai toh woh nahi pass kiye toh bhi chalega
                          })
                        )
                      }
                      className={`mt-2 flex items-center justify-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg transition cursor-pointer ${
                        alreadyAdded
                          ? "bg-emerald-200 text-emerald-800 border border-emerald-800 cursor-default"
                          : "bg-violet-500 text-zinc-900 hover:bg-violet-400"
                      }`}
                    >
                      {alreadyAdded ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          Added
                        </>
                      ) : (
                        <>
                          <Plus className="w-3.5 h-3.5" />
                          Watchlist
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </section>
      <WatchlistSection />
    </>
  )
}