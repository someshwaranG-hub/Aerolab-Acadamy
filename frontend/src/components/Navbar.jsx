import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { logout } from '../store/slices/authSlice'
import { Menu, X, Moon, Sun, LogOut, User } from 'lucide-react'
import toast from 'react-hot-toast'

function Navbar({ isDarkMode, setIsDarkMode }) {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { user, isAuthenticated } = useSelector(state => state.auth)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const handleLogout = () => {
    dispatch(logout())
    toast.success('Logged out successfully')
    navigate('/login')
  }

  return (
    <nav className="glass-effect border-b border-aerospace-700 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-drone-400 to-drone-600 flex items-center justify-center">
              <span className="text-white font-bold text-xl">AL</span>
            </div>
            <span className="text-xl font-bold gradient-text hidden sm:inline">AeroLab</span>
          </Link>

          {/* Desktop Navigation */}
          {isAuthenticated && (
            <div className="hidden md:flex items-center gap-8">
              <Link to="/dashboard" className="text-aerospace-300 hover:text-drone-400 transition">
                Dashboard
              </Link>
              <Link to="/lessons" className="text-aerospace-300 hover:text-drone-400 transition">
                Lessons
              </Link>
              <Link to="/quizzes" className="text-aerospace-300 hover:text-drone-400 transition">
                Quizzes
              </Link>
              <Link to="/ai-tutor" className="text-aerospace-300 hover:text-drone-400 transition">
                AI Tutor
              </Link>
            </div>
          )}

          {/* Right Side Controls */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="p-2 rounded-lg hover:bg-aerospace-700 transition"
            >
              {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            {isAuthenticated && (
              <>
                <div className="hidden sm:flex items-center gap-2 pl-4 border-l border-aerospace-700">
                  <img
                    src={user?.avatar || 'https://via.placeholder.com/32'}
                    alt={user?.name}
                    className="w-8 h-8 rounded-full"
                  />
                  <span className="text-sm text-aerospace-300 hidden lg:inline">{user?.name}</span>
                </div>
                <button
                  onClick={handleLogout}
                  className="p-2 rounded-lg hover:bg-red-500/20 text-red-400 transition"
                >
                  <LogOut size={20} />
                </button>
              </>
            )}

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-aerospace-700 transition"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && isAuthenticated && (
          <div className="md:hidden border-t border-aerospace-700 py-4">
            <Link to="/dashboard" className="block px-4 py-2 text-aerospace-300 hover:text-drone-400">
              Dashboard
            </Link>
            <Link to="/lessons" className="block px-4 py-2 text-aerospace-300 hover:text-drone-400">
              Lessons
            </Link>
            <Link to="/quizzes" className="block px-4 py-2 text-aerospace-300 hover:text-drone-400">
              Quizzes
            </Link>
            <Link to="/ai-tutor" className="block px-4 py-2 text-aerospace-300 hover:text-drone-400">
              AI Tutor
            </Link>
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navbar
