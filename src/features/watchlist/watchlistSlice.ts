import { createAsyncThunk, createSlice, type PayloadAction } from "@reduxjs/toolkit"
import {
  addWatchlistItemApi,
  deleteWatchlistItemApi,
  fetchWatchlistApi,
  updateWatchlistItemApi,
  type AddWatchlistPayload,
  type UpdateWatchlistPayload,
  type WatchlistRecord,
} from "../../api/watchlistApi"

export type StatusFilter = "All" | "Plan to Watch" | "Watching" | "Completed"

interface WatchlistState {
  items: WatchlistRecord[]
  statusFilter: StatusFilter
  loading: boolean
  error: string | null
}

const initialState: WatchlistState = {
  items: [],
  statusFilter: "All",
  loading: false,
  error: null,
}

export const fetchWatchlist = createAsyncThunk(
  "watchlist/fetchWatchlist",
  async (userId: string) => {
    return await fetchWatchlistApi(userId)
  }
)

export const addWatchlistItem = createAsyncThunk(
  "watchlist/addWatchlistItem",
  async (payload: AddWatchlistPayload) => {
    return await addWatchlistItemApi(payload)
  }
)

export const updateWatchlistItem = createAsyncThunk(
  "watchlist/updateWatchlistItem",
  async ({ id, updates }: { id: string; updates: UpdateWatchlistPayload }) => {
    return await updateWatchlistItemApi(id, updates)
  }
)

export const deleteWatchlistItem = createAsyncThunk(
  "watchlist/deleteWatchlistItem",
  async (id: string) => {
    await deleteWatchlistItemApi(id)
    return id
  }
)

const watchlistSlice = createSlice({
  name: "watchlist",
  initialState,
  reducers: {
    setStatusFilter(state, action: PayloadAction<StatusFilter>) {
      state.statusFilter = action.payload
    },
    clearWatchlist(state) {
      state.items = []
      state.error = null
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchWatchlist.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchWatchlist.fulfilled, (state, action) => {
        state.loading = false
        state.items = action.payload
      })
      .addCase(fetchWatchlist.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message ?? "Failed to load watchlist"
      })
      .addCase(addWatchlistItem.fulfilled, (state, action) => {
        state.items.unshift(action.payload)
      })
      .addCase(updateWatchlistItem.fulfilled, (state, action) => {
        const index = state.items.findIndex((item) => item._id === action.payload._id)
        if (index !== -1) {
          state.items[index] = action.payload
        }
      })
      //mongoDB new item bhejta hai (updated wala)
      .addCase(deleteWatchlistItem.fulfilled, (state, action) => {
        state.items = state.items.filter((item) => item._id !== action.payload)
      })
  },
})

export const { setStatusFilter, clearWatchlist } = watchlistSlice.actions
export default watchlistSlice.reducer

/*
import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { MovieItem, SearchMovieResult, StatusFilter, WatchStatus } from '../../types/movie';

interface WatchlistState {
  items: MovieItem[];
  filter: StatusFilter;
}

const initialState: WatchlistState = {
  items: [],
  filter: 'all',
};

const watchlistSlice = createSlice({
  name: 'watchlist',
  initialState,
  reducers: {
    addToWatchlist(state, action: PayloadAction<SearchMovieResult>) {
      const exists = state.items.some((item) => item.id === action.payload.externalId);
      if (exists) return;

      const newItem: MovieItem = {
        id: action.payload.externalId,
        title: action.payload.title,
        year: action.payload.year,
        posterUrl: action.payload.posterUrl,
        genre: action.payload.genre,
        status: 'want_to_watch',
      };
      state.items.unshift(newItem);
    },

    updateWatchStatus(
      state,
      action: PayloadAction<{ id: string; status: WatchStatus }>
    ) {
      const movie = state.items.find((item) => item.id === action.payload.id);
      if (movie) {
        movie.status = action.payload.status;
      }
    },

    setRating(
      state,
      action: PayloadAction<{ id: string; rating: number }>
    ) {
      const movie = state.items.find((item) => item.id === action.payload.id);
      if (movie) {
        movie.rating = action.payload.rating;
      }
    },

    removeFromWatchlist(state, action: PayloadAction<string>) {
      state.items = state.items.filter((item) => item.id !== action.payload);
    },

    setFilter(state, action: PayloadAction<StatusFilter>) {
      state.filter = action.payload;
    },
  },
});

export const {
  addToWatchlist,
  updateWatchStatus,
  setRating,
  removeFromWatchlist,
  setFilter,
} = watchlistSlice.actions;

export default watchlistSlice.reducer;
*/