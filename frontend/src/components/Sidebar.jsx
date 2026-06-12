import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Book, BarChart3, Cpu, Box, Briefcase, MessageSquare, Award, Download, Home } from 'lucide-react'

function Sidebar({ isOpen }) {
  const location = useLocation()

  const menuItems = [
    { icon: Home, label: 'Dashboard', path: '/dashboard' },
    { icon: Book, label: 'Lessons', path: '/lessons' },
    { icon: BarChart3, label: 'Quizzes', path: '/quizzes' },
    { icon: Cpu, label: 'Simulators', path: '/simulators' },
    { icon: Box, label: 'CAD Center', path: '/cad-center' },
    { icon: Briefcase, label: 'Projects', path: '/projects' },
    { icon: MessageSquare, label: 'AI Tutor', path: '/ai-tutor' },
    { icon: Award, label: 'Certificates', path: '/certificates' },
    { icon: Download, label: 'Downloads', path: '/downloads' }
  ]

  return (
    <aside
      className={`glass-effect border-r border-aerospace-700 w-64 transition-all duration-300 overflow-y-auto ${
        isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
      } fixed md:relative h-full md:h-auto z-40`}
    >
      <div className="p-6">
        <h2 className="text-lg font-bold mb-8 gradient-text">Navigation</h2>
        <nav className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon
            const isActive = location.pathname === item.path
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                  isActive
                    ? 'bg-gradient-to-r from-drone-500/20 to-drone-600/20 border border-drone-500/30 text-drone-400'
                    : 'text-aerospace-400 hover:text-aerospace-200 hover:bg-aerospace-700/50'
                }`}
              >
                <Icon size={20} />
                <span>{item.label}</span>
              </Link>
            )
          })}
        </nav>
      </div>
    </aside>
  )
}

export default Sidebar
