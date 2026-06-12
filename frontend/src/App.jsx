import React, { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { Provider } from 'react-redux'
import store from './store'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import Footer from './components/Footer'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Lessons from './pages/Lessons'
import LessonDetail from './pages/LessonDetail'
import Quizzes from './pages/Quizzes'
import Simulators from './pages/Simulators'
import CADCenter from './pages/CADCenter'
import Projects from './pages/Projects'
import AITutor from './pages/AITutor'
import Certificates from './pages/Certificates'
import DownloadCenter from './pages/DownloadCenter'
import ProtectedRoute from './components/ProtectedRoute'
import { Toaster } from 'react-hot-toast'

function App() {
  const [isDarkMode, setIsDarkMode] = useState(true)
  const [sidebarOpen, setSidebarOpen] = useState(true)

  return (
    <Provider store={store}>
      <Router>
        <Toaster position="top-right" />
        <div className="flex flex-col min-h-screen bg-gradient-to-br from-aerospace-950 via-aerospace-900 to-aerospace-800">
          <Navbar isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />
          <div className="flex flex-1 overflow-hidden">
            <Sidebar isOpen={sidebarOpen} />
            <main className="flex-1 overflow-auto">
              <Routes>
                <Route path="/" element={<Navigate to="/login" />} />
                <Route path="/login" element={<Login />} />
                <Route element={<ProtectedRoute />}>
                  <Route path="/dashboard" element={<Dashboard />} />
                  <Route path="/lessons" element={<Lessons />} />
                  <Route path="/lesson/:id" element={<LessonDetail />} />
                  <Route path="/quizzes" element={<Quizzes />} />
                  <Route path="/simulators" element={<Simulators />} />
                  <Route path="/cad-center" element={<CADCenter />} />
                  <Route path="/projects" element={<Projects />} />
                  <Route path="/ai-tutor" element={<AITutor />} />
                  <Route path="/certificates" element={<Certificates />} />
                  <Route path="/downloads" element={<DownloadCenter />} />
                </Route>
              </Routes>
            </main>
          </div>
          <Footer />
        </div>
      </Router>
    </Provider>
  )
}

export default App
