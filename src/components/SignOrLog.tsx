import { useState, type FormEvent } from "react"
import { useNavigate } from "react-router-dom"
import axios from "axios"
import { loginUserApi, signupUserApi } from "../api/authApi"
import { saveStoredUser } from "../utils/authUser"

const INPUT_CLASS =
  "h-10 w-80 border-2 border-violet-400 rounded-xl p-2 focus:outline-none focus:border-violet-600"

type AuthUserResponse = {
  id?: string
  _id?: string
  username?: string
}

export default function SignOrLog() {
  const navigate = useNavigate()

  const [logIn, setLogIn] = useState(true)
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const [errorMsg, setErrorMsg] = useState("")

  const subtitle = logIn
    ? "Your world of cinema awaits!"
    : "Get inside the world of cinema!"
  const heading = logIn ? "Welcome Back" : "Become a Member"
  const submitText = loading
    ? "Please wait..."
    : logIn
      ? "Log In"
      : "Sign up"
  const switchText = logIn
    ? "Not a member? Sign up"
    : "Already a member? Log in"
  const usernamePlaceholder = logIn
    ? "enter your username"
    : "create a username (min 4 chars)"
  const passwordPlaceholder = logIn
    ? "enter your password"
    : "create a password (min 8 chars)"

  const isUsernameValid = username.trim().length >= 4
  const isPasswordValid = password.length >= 8
  const disabled = !(isUsernameValid && isPasswordValid) || loading

  const handleToggleMode = () => {
    setLogIn((prev) => !prev)
    setUsername("")
    setPassword("")
    setErrorMsg("")
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (disabled) return

    setLoading(true)
    setErrorMsg("")

    try {
      const payload = {
        username: username.trim(),
        password,
      }

      const res = logIn
        ? await loginUserApi(payload)
        : await signupUserApi(payload)

      const rawUser = (res?.user ?? res) as AuthUserResponse | undefined
      const userId = rawUser?.id ?? rawUser?._id

      if (!userId) {
        setErrorMsg("User ID missing in server response")
        return
      }

      saveStoredUser({
        id: String(userId),
        username: rawUser?.username ?? payload.username,
      })

      navigate("/search")
    } catch (err) {
      if (axios.isAxiosError(err)) {
        setErrorMsg(err.response?.data?.message ?? "Authentication failed")
      } else {
        setErrorMsg("Something went wrong")
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex items-center justify-center h-120 rounded-2xl mt-15 bg-zinc-700 max-w-2xl mx-auto">
      <form
        onSubmit={handleSubmit}
        className="flex flex-col h-100 w-150 bg-zinc-800 rounded-2xl border-3 border-violet-500 hover:h-102 hover:w-152 transition-all duration-300 ease-in-out"
      >
        <h1 className="mx-3 mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-violet-500">
          CineShelf
        </h1>
        <p className="mx-3 text-zinc-300">{subtitle}</p>
        <h2 className="mx-3 mt-4 text-center text-2xl font-bold text-violet-500">
          {heading}
        </h2>

        <div className="flex flex-col items-center justify-center gap-3 mt-3">
          <input
            type="text"
            placeholder={usernamePlaceholder}
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className={`${INPUT_CLASS} mt-1`}
          />
          <input
            type="password"
            placeholder={passwordPlaceholder}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={INPUT_CLASS}
          />

          {errorMsg && (
            <p className="text-sm text-rose-400 font-medium">{errorMsg}</p>
          )}

          <button
            type="submit"
            disabled={disabled}
            className={`h-8 px-4 font-semibold rounded-xl ${
              disabled
                ? "bg-zinc-800 text-zinc-200/50 border border-zinc-200/50 cursor-not-allowed"
                : "bg-violet-600 hover:bg-violet-500 transition"
            }`}
          >
            {submitText}
          </button>

          <button
            type="button"
            onClick={handleToggleMode}
            className="text-zinc-300 hover:text-zinc-400 transition"
          >
            {switchText}
          </button>

          <h2 className="text-xl text-violet-500 font-semibold">
            Eat • Watch Cinema • Sleep
          </h2>
        </div>
      </form>
    </div>
  )
}