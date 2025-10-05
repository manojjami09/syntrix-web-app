import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { scheduleAPI } from '../services/api'
import { authAPI } from '../services/auth'

export default function Schedule() {
  const [schedules, setSchedules] = useState([])
  const [activeClass, setActiveClass] = useState('Class 1')
  const [activity, setActivity] = useState({ time: '', description: '' })
  const [loading, setLoading] = useState(false)

  const classes = Array.from({ length: 10 }, (_, i) => `Class ${i + 1}`)

  useEffect(() => {
    loadSchedules()
  }, [])

  const loadSchedules = async () => {
    try {
      const res = await scheduleAPI.getAll()
      setSchedules(Array.isArray(res.data) ? res.data : [])
    } catch (err) {
      console.error('Failed to load schedules:', err)
      setSchedules([])
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!authAPI.isAuthenticated()) {
      alert('Please login to add activities!')
      return
    }

    if (!activity.time || !activity.description) {
      alert('Please fill in both time and description!')
      return
    }

    setLoading(true)
    try {
      const res = await scheduleAPI.create({
        section: activeClass,
        time: activity.time,
        description: activity.description
      })
      
      setSchedules([...schedules, res.data])
      setActivity({ time: '', description: '' })
      alert('Activity added successfully!')
    } catch (err) {
      console.error('Failed to add activity:', err)
      alert('Failed to add activity. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id, description) => {
    if (!authAPI.isAuthenticated()) {
      alert('Please login to delete activities!')
      return
    }

    const confirmed = window.confirm(`Are you sure you want to delete "${description}"?`)
    if (!confirmed) return

    try {
      await scheduleAPI.delete(id)
      setSchedules(schedules.filter(s => s.id !== id))
      alert('Activity deleted successfully!')
    } catch (err) {
      console.error('Failed to delete activity:', err)
      alert('Failed to delete activity. Please try again.')
    }
  }

  // Filter schedules for active class
  const classSchedules = schedules
    .filter(s => s.section === activeClass)
    .sort((a, b) => a.time_slot.localeCompare(b.time_slot))

  return (
    <div>
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Class Schedule</h1>
        <Link to="/home" className="text-gray-600 hover:text-black">
          Back to Home
        </Link>
      </div>

      {/* Class Selector */}
      <div className="mb-8">
        <div className="flex space-x-2 overflow-x-auto pb-2">
          {classes.map(cls => (
            <button
              key={cls}
              onClick={() => setActiveClass(cls)}
              className={`px-6 py-2 rounded-full whitespace-nowrap font-medium transition-colors ${
                activeClass === cls
                  ? 'bg-black text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {cls}
            </button>
          ))}
        </div>
        {/* Scroll Indicator */}
        <div className="flex items-center justify-between mt-2 text-gray-400">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </div>
      </div>

      {/* Schedule Content */}
      <div className="bg-white rounded-lg border border-gray-200 p-8">
        <h2 className="text-2xl font-bold mb-6">{activeClass} - October 5, 2025</h2>

        {/* Add Activity Form */}
        <form onSubmit={handleSubmit} className="mb-8">
          <div className="flex space-x-4 items-end mb-4">
            <div className="flex-shrink-0">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Time *
              </label>
              <input
                type="time"
                value={activity.time}
                onChange={(e) => setActivity({ ...activity, time: e.target.value })}
                className="px-4 py-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-gray-400"
                required
              />
            </div>
            <div className="flex-grow">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Activity Description *
              </label>
              <input
                type="text"
                placeholder="e.g., Mathematics - Room 101"
                value={activity.description}
                onChange={(e) => setActivity({ ...activity, description: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-gray-400"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-black text-white py-3 rounded hover:bg-gray-800 transition-colors font-medium disabled:bg-gray-400"
          >
            {loading ? 'Saving...' : 'Save Activity'}
          </button>
        </form>

        {/* Schedule Display */}
        {classSchedules.length === 0 ? (
          <div className="text-center py-8 bg-gray-50 rounded-lg border border-gray-200">
            <div className="text-gray-400 mb-3">
              <svg className="w-12 h-12 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <p className="text-gray-600 text-lg">No activities scheduled for {activeClass}</p>
            <p className="text-gray-500 text-sm mt-1">Add your first activity above</p>
          </div>
        ) : (
          <div className="space-y-3">
            <h3 className="text-lg font-semibold mb-4 flex items-center">
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              Today's Schedule ({classSchedules.length} {classSchedules.length === 1 ? 'activity' : 'activities'})
            </h3>
            
            {classSchedules.map(schedule => (
              <div 
                key={schedule.id} 
                className="flex items-center justify-between p-4 bg-white border border-gray-200 rounded-lg hover:shadow-md transition-shadow"
              >
                <div className="flex items-center space-x-4 flex-grow">
                  <div className="flex-shrink-0 w-20">
                    <div className="text-lg font-bold text-blue-600">
                      {schedule.time_slot}
                    </div>
                  </div>
                  <div className="flex-grow">
                    <p className="text-gray-800 font-medium">{schedule.activity}</p>
                  </div>
                </div>
                
                {authAPI.isAuthenticated() && (
                  <button
                    onClick={() => handleDelete(schedule.id, schedule.activity)}
                    className="ml-4 p-2 text-red-600 hover:bg-red-50 rounded transition-colors"
                    title="Delete activity"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
