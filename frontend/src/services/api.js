import axios from 'axios'

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
})

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => Promise.reject(error)
)

// Auth APIs
export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  getProfile: () => api.get('/auth/profile'),
  updateProfile: (data) => api.put('/auth/profile', data),
  logout: () => api.post('/auth/logout')
}

// Lesson APIs
export const lessonAPI = {
  getAllLessons: () => api.get('/lessons'),
  getLessonById: (id) => api.get(`/lessons/${id}`),
  createLesson: (data) => api.post('/lessons', data),
  updateLesson: (id, data) => api.put(`/lessons/${id}`, data),
  deleteLesson: (id) => api.delete(`/lessons/${id}`)
}

// Quiz APIs
export const quizAPI = {
  getQuizzes: () => api.get('/quizzes'),
  getQuizById: (id) => api.get(`/quizzes/${id}`),
  submitQuiz: (id, data) => api.post(`/quizzes/${id}/submit`, data),
  getQuizResults: (id) => api.get(`/quizzes/${id}/results`)
}

// Progress APIs
export const progressAPI = {
  getProgress: () => api.get('/progress'),
  updateProgress: (data) => api.put('/progress', data),
  getCompletedLessons: () => api.get('/progress/completed'),
  markLessonComplete: (lessonId) => api.post(`/progress/complete/${lessonId}`)
}

// Simulator APIs
export const simulatorAPI = {
  getSimulators: () => api.get('/simulators'),
  getSimulatorById: (id) => api.get(`/simulators/${id}`),
  saveSimulatorState: (id, data) => api.post(`/simulators/${id}/save`, data)
}

// CAD APIs
export const cadAPI = {
  getCourses: () => api.get('/cad/courses'),
  getCourseById: (id) => api.get(`/cad/courses/${id}`),
  getModels: () => api.get('/cad/models'),
  downloadModel: (id) => api.get(`/cad/models/${id}/download`)
}

// Project APIs
export const projectAPI = {
  getProjects: () => api.get('/projects'),
  getProjectById: (id) => api.get(`/projects/${id}`),
  createProject: (data) => api.post('/projects', data),
  updateProject: (id, data) => api.put(`/projects/${id}`, data),
  deleteProject: (id) => api.delete(`/projects/${id}`)
}

// Certificate APIs
export const certificateAPI = {
  getCertificates: () => api.get('/certificates'),
  generateCertificate: (courseId) => api.post(`/certificates/generate/${courseId}`),
  downloadCertificate: (id) => api.get(`/certificates/${id}/download`)
}

// Download APIs
export const downloadAPI = {
  getResources: () => api.get('/downloads'),
  downloadResource: (id) => api.get(`/downloads/${id}`)
}

export default api
