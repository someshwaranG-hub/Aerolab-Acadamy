import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  completedLessons: [],
  totalProgress: 0,
  quizScores: {},
  certificates: []
}

const progressSlice = createSlice({
  name: 'progress',
  initialState,
  reducers: {
    updateProgress: (state, action) => {
      state.totalProgress = action.payload
    },
    addCompletedLesson: (state, action) => {
      if (!state.completedLessons.includes(action.payload)) {
        state.completedLessons.push(action.payload)
      }
    },
    updateQuizScore: (state, action) => {
      state.quizScores[action.payload.lessonId] = action.payload.score
    },
    addCertificate: (state, action) => {
      state.certificates.push(action.payload)
    }
  }
})

export const { updateProgress, addCompletedLesson, updateQuizScore, addCertificate } = progressSlice.actions
export default progressSlice.reducer
