import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { lessonAPI, progressAPI } from '../services/api'
import { PlayCircle, FileText, CheckCircle, Download } from 'lucide-react'
import toast from 'react-hot-toast'

function LessonDetail() {
  const { id } = useParams()
  const [lesson, setLesson] = useState(null)
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('video')
  const [completed, setCompleted] = useState(false)

  useEffect(() => {
    fetchLesson()
  }, [id])

  const fetchLesson = async () => {
    try {
      setLoading(true)
      const response = await lessonAPI.getLessonById(id)
      setLesson(response.data)
    } catch (error) {
      toast.error('Failed to load lesson')
    } finally {
      setLoading(false)
    }
  }

  const handleMarkComplete = async () => {
    try {
      await progressAPI.markLessonComplete(id)
      setCompleted(true)
      toast.success('Lesson marked as complete!')
    } catch (error) {
      toast.error('Failed to mark lesson complete')
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-drone-500"></div>
      </div>
    )
  }

  if (!lesson) return null

  return (
    <div className="p-4 md:p-8 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold mb-2">{lesson.title}</h1>
        <p className="text-aerospace-400 mb-4">{lesson.description}</p>
        <button
          onClick={handleMarkComplete}
          className={`px-6 py-2 rounded-lg font-semibold transition flex items-center gap-2 ${
            completed
              ? 'bg-green-500/20 text-green-400 border border-green-500/30'
              : 'bg-gradient-to-r from-drone-500 to-drone-600 text-white hover:shadow-lg'
          }`}
        >
          {completed ? (
            <>
              <CheckCircle size={20} />
              Completed
            </>
          ) : (
            'Mark as Complete'
          )}
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-4 border-b border-aerospace-700">
        {[
          { id: 'video', label: 'Video Tutorial', icon: PlayCircle },
          { id: 'notes', label: 'Notes', icon: FileText },
          { id: 'resources', label: 'Resources', icon: Download }
        ].map((tab) => {
          const Icon = tab.icon
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-3 transition border-b-2 ${
                activeTab === tab.id
                  ? 'border-drone-500 text-drone-400'
                  : 'border-transparent text-aerospace-400 hover:text-aerospace-300'
              }`}
            >
              <Icon size={20} />
              {tab.label}
            </button>
          )
        })}
      </div>

      {/* Content */}
      <div className="glass-effect rounded-xl p-6 border border-aerospace-700">
        {activeTab === 'video' && (
          <div className="aspect-video rounded-lg overflow-hidden bg-black">
            <iframe
              width="100%"
              height="100%"
              src={lesson.videoUrl}
              title={lesson.title}
              allowFullScreen
            ></iframe>
          </div>
        )}

        {activeTab === 'notes' && (
          <div className="prose prose-invert max-w-none">
            <div dangerouslySetInnerHTML={{ __html: lesson.notes }} />
          </div>
        )}

        {activeTab === 'resources' && (
          <div className="space-y-4">
            {lesson.resources?.map((resource) => (
              <a
                key={resource._id}
                href={resource.url}
                download
                className="flex items-center justify-between p-4 rounded-lg bg-aerospace-800/50 hover:bg-aerospace-800 transition"
              >
                <span className="font-medium">{resource.name}</span>
                <Download size={20} className="text-drone-400" />
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default LessonDetail
