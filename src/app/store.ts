import {configureStore} from '@reduxjs/toolkit'
import WatchlistReducer from '../features/watchlist/watchlistSlice';

export const store = configureStore({
    reducer:{
        watchlist:WatchlistReducer
    }
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
//In dono lines ka kaam TypeScript types banana hai taaki jab store se data read 
// kare ya actions dispatch kare, toh TypeScript ko pehle se pata ho ki 
// andar kya shape aur kaunse functions hain.
//Redux store ke saath TypeScript ki type safety ko automatically connect karna hai taaki aapko har slice ya action ka type manually likhna na pade.