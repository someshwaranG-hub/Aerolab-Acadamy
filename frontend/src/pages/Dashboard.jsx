import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import { BarChart3, BookOpen, Cpu, Zap, TrendingUp, Clock } from 'lucide-react'
import { progressAPI, lessonAPI } from '../services/api'
import toast from 'react-hot-toast'

function Dashboard() {
  const { user } = useSelector(state => state.auth)
  const [stats, setStats] = useState({
    lessonsCompleted: 0,
    totalProgress: 0,
    quizzesPassed: 0,
    certificatesEarned: 0
  })
  const [recentLessons, setRecentLessons] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {
    try {
      setLoading(true)
      const [progressRes, lessonsRes] = await Promise.all([
        progressAPI.getProgress(),
        lessonAPI.getAllLessons()
      ])
      
      setStats(progressRes.data)
      setRecentLessons(lessonsRes.data.slice(0, 5))
    } catch (error) {
      toast.error('Failed to load dashboard')
    } finally {
      setLoading(false)
    }
  }

  const StatCard = ({ icon: Icon, label, value, color }) => (
    <div className="glass-effect rounded-xl p-6 border border-aerospace-700 hover:border-drone-500/50 transition">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-aerospace-400 text-sm mb-1">{label}</p>
          <p className="text-3xl font-bold gradient-text">{value}</p>
        </div>
        <div className={`p-3 rounded-lg ${color}`}>
          <Icon size={28} />
        </div>
      </div>
    </div>
  )

  return (
    <div className="p-4 md:p-8 space-y-8">
      {/* Welcome Section */}
      <div>
        <h1 className="text-4xl font-bold mb-2">Welcome back, <span className="gradient-text">{user?.name}</span>!</h1>
        <p className="text-aerospace-400">Continue your aerospace learning journey</p>
      </div>

      {/* Statistics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          icon={BookOpen} 
          label="Lessons Completed" 
          value={stats.lessonsCompleted}
          color="bg-blue-500/20"
        />
        <StatCard 
          icon={TrendingUp} 
          label="Overall Progress" 
          value={`${stats.totalProgress}%`}
          color="bg-green-500/20"
        />
        <StatCard 
          icon={BarChart3} 
          label="Quizzes Passed" 
          value={stats.quizzesPassed}
          color="bg-purple-500/20"
        />
        <StatCard 
          icon={Zap} 
          label="Certificates" 
          value={stats.certificatesEarned}
          color="bg-yellow-500/20"
        />
      </div>

      {/* Recent Lessons */}
      <div className="glass-effect rounded-xl p-6 border border-aerospace-700">
        <h2 className="text-2xl font-bold mb-6">Recent Lessons</h2>
        {loading ? (
          <div className="flex justify-center py-8">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-drone-500"></div>
          </div>
        ) : (
          <div className="space-y-4">
            {recentLessons.map((lesson) => (
              <div key={lesson._id} className="flex items-center justify-between p-4 bg-aerospace-800/50 rounded-lg hover:bg-aerospace-800 transition">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-drone-400 to-drone-600 flex items-center justify-center">
                    <BookOpen size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold">{lesson.title}</h3>
                    <p className="text-aerospace-400 text-sm">{lesson.category}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-drone-400 font-semibold">Start Learning →</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Dashboard
