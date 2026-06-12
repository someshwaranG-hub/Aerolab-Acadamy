import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { lessonAPI } from '../services/api'
import { BookOpen, Clock, Star } from 'lucide-react'
import toast from 'react-hot-toast'

function Lessons() {
  const [lessons, setLessons] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    fetchLessons()
  }, [])

  const fetchLessons = async () => {
    try {
      setLoading(true)
      const response = await lessonAPI.getAllLessons()
      setLessons(response.data)
    } catch (error) {
      toast.error('Failed to load lessons')
    } finally {
      setLoading(false)
    }
  }

  const categories = ['All', 'Basics', 'Aerodynamics', 'Drones', 'CAD', 'Advanced']

  return (
    <div className="p-4 md:p-8 space-y-8">
      <div>
        <h1 className="text-4xl font-bold mb-2">Lessons</h1>
        <p className="text-aerospace-400">Master aeronautical concepts through structured lessons</p>
      </div>

      {/* Filter */}
      <div className="flex gap-3 overflow-x-auto pb-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat.toLowerCase())}
            className={`px-4 py-2 rounded-full whitespace-nowrap transition ${
              (cat.toLowerCase() === filter || (filter === 'all' && cat === 'All'))
                ? 'bg-gradient-to-r from-drone-500 to-drone-600'
                : 'bg-aerospace-700/50 hover:bg-aerospace-700'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Lessons Grid */}
      {loading ? (
        <div className="flex justify-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-drone-500"></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {lessons.map((lesson) => (
            <Link
              key={lesson._id}
              to={`/lesson/${lesson._id}`}
              className="group glass-effect rounded-xl overflow-hidden border border-aerospace-700 hover:border-drone-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-drone-500/20"
            >
              <div className="relative h-40 bg-gradient-to-br from-drone-500/20 to-drone-600/20 overflow-hidden">
                {lesson.thumbnail && (
                  <img
                    src={lesson.thumbnail}
                    alt={lesson.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                )}
                <div className="absolute top-4 right-4 bg-drone-500 px-3 py-1 rounded-full text-white text-xs font-semibold">
                  {lesson.difficulty}
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-bold text-lg mb-2 group-hover:text-drone-400 transition">
                  {lesson.title}
                </h3>
                <p className="text-aerospace-400 text-sm mb-4 line-clamp-2">
                  {lesson.description}
                </p>
                <div className="flex items-center justify-between text-aerospace-400 text-sm">
                  <div className="flex items-center gap-2">
                    <Clock size={16} />
                    <span>{lesson.duration} min</span>
                  </div>
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={14}
                        className={i < lesson.rating ? 'fill-yellow-400 text-yellow-400' : 'text-aerospace-600'}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}

export default Lessons
