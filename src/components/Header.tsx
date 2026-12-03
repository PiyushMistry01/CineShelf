import { useNavigate } from "react-router-dom"
import { UseAppSelector } from "../app/hooks"
import { clearStoredUser } from "../utils/authUser"

export default function Header() {
  const navigate = useNavigate()
  const totalSaved = UseAppSelector((state)=>state.watchlist.items.length)  

  function handleLogout(){
    clearStoredUser()
    navigate('/')
  }
  return (
     <header className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-600 pb-5 mb-7">
        <div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-violet-500">
              CineShelf
            </h1>
            <p className="text-sm text-zinc-400 mt-1">
              Search shows, manage your watchlist, and track ratings
            </p>
        </div>

        <div className="flex gap-4 items-center">
            <p className="text-sm font-medium px-3.5 py-1.5 rounded-full bg-zinc-800 text-zinc-200 border border-zinc-800">Saved in Watchlist: <span className="text-violet-500 font-semibold">{totalSaved}</span></p>
            <button onClick={handleLogout} className="h-6 w-20 bg-violet-500 font-semibold rounded-2xl text-zinc-100 text-sm hover:bg-violet-400 transition">Log out</button>
        </div>

    </header>
  )
}
