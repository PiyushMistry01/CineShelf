export type WatchStatus = "want_to_watch" | "watching" | "watched"

export type StatusFilter = "all" | WatchStatus

export interface MovieItem {
    id:string,
    title:string,
    year:string,
    posterUrl:string,
    genre?:string,
    status:WatchStatus,
    rating?:number
    notes?:string
}

export interface SearchMovieResult {
    externalId:string,
    title:string,
    year:string,
    posterUrl:string,
    genre?:string,
}