import { configureStore } from '@reduxjs/toolkit'
import authReducer from './slices/authSlice'
import lessonReducer from './slices/lessonSlice'
import progressReducer from './slices/progressSlice'

const store = configureStore({
  reducer: {
    auth: authReducer,
    lesson: lessonReducer,
    progress: progressReducer
  }
})

export default store
