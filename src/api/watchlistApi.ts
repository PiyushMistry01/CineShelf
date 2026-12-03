import { backendApi } from "./backendApi"

export type WatchStatus = "Plan to Watch" | "Watching" | "Completed"

export interface WatchlistRecord {
  _id: string
  userId: string
  showId: number
  title: string
  posterUrl: string | null
  rating: number | null
  status: WatchStatus
  createdAt?: string
  updatedAt?: string
  year?: string
  genre?: string
}

export interface AddWatchlistPayload {
  userId?: string
  showId: number
  title: string
  year?: string
  genre?: string
  posterUrl?: string | null
  rating?: number | null
  status?: WatchStatus
}

export interface UpdateWatchlistPayload {
  status?: WatchStatus
  rating?: number | null
}

export async function fetchWatchlistApi(
  userId: string
): Promise<WatchlistRecord[]> {
  const { data } = await backendApi.get<WatchlistRecord[]>("/watchlist", {
    params: { userId },
  })
  return data
}

export async function addWatchlistItemApi(
  payload: AddWatchlistPayload
): Promise<WatchlistRecord> {
  const { data } = await backendApi.post<WatchlistRecord>("/watchlist", payload)
  return data
}

export async function updateWatchlistItemApi(
  id: string,
  payload: UpdateWatchlistPayload
): Promise<WatchlistRecord> {
  const { data } = await backendApi.patch<WatchlistRecord>(
    `/watchlist/${id}`,
    payload
  )
  return data
}

export async function deleteWatchlistItemApi(id: string): Promise<void> {
  await backendApi.delete(`/watchlist/${id}`)
}