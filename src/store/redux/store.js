import { configureStore } from '@reduxjs/toolkit'
import createSlice from '../redux/reduxsync'
import asyncSlice from "./reduxasync"
export const store = configureStore({
  reducer: {
    sync: createSlice,
    async: asyncSlice
  },
})