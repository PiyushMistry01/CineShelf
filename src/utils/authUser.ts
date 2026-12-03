export interface ActiveUser {
  id: string
  username: string
}

export function saveStoredUser(user: ActiveUser): void {
  localStorage.setItem("cineshelf_user", JSON.stringify(user))
}

export function getStoredUser(): ActiveUser | null {
  const raw = localStorage.getItem("cineshelf_user")
  if (!raw) return null

  try {
    const parsed = JSON.parse(raw) as Partial<ActiveUser>
    //as Partial<ActiveUser> matlab ActiveUser ke sab properties ko optional maano kyuki localStorage data kabhi corrupt ya inconsistent ho sakta hai
    if (!parsed.id) return null
    return {
      id: parsed.id,
      username: parsed.username ?? "",
    }
  } catch {
    return null
  }
}

export function clearStoredUser(): void {
  localStorage.removeItem("cineshelf_user")
}