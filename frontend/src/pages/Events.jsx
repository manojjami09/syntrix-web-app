import React, { useEffect, useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import { eventsAPI } from '../services/api'
import { authAPI } from '../services/auth'

export default function Events() {
  const [events, setEvents] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [loading, setLoading] = useState(false)
  const [newEvent, setNewEvent] = useState({
    title: '',
    description: '',
    date: '',
    image: ''
  })
  const [useCamera, setUseCamera] = useState(false)
  const [stream, setStream] = useState(null)
  const videoRef = useRef(null)
  const canvasRef = useRef(null)
  const fileInputRef = useRef(null)

  useEffect(() => {
    fetchEvents()
  }, [])

  useEffect(() => {
    // Cleanup camera stream on unmount
    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop())
      }
    }
  }, [stream])

  const fetchEvents = async () => {
    try {
      const res = await eventsAPI.getAll()
      setEvents(res.data)
    } catch (err) {
      console.error('Failed to fetch events:', err)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!authAPI.isAuthenticated()) {
      alert('Please login to add events!')
      return
    }

    setLoading(true)
    try {
      const res = await eventsAPI.create(newEvent)
      setEvents([res.data, ...events])
      setNewEvent({ title: '', description: '', date: '', image: '' })
      setShowForm(false)
      alert('Event added successfully!')
    } catch (err) {
      console.error('Failed to add event:', err)
      alert('Failed to add event. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id, title) => {
    if (!authAPI.isAuthenticated()) {
      alert('Please login to delete events!')
      return
    }

    const confirmed = window.confirm(`Are you sure you want to delete "${title}"?`)
    if (!confirmed) return

    try {
      await eventsAPI.delete(id)
      setEvents(events.filter(e => e.id !== id))
      alert('Event deleted successfully!')
    } catch (err) {
      console.error('Failed to delete event:', err)
      if (err.response?.status === 403) {
        alert('You can only delete your own events!')
      } else {
        alert('Failed to delete event. Please try again.')
      }
    }
  }

  const startCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'environment' } 
      })
      setStream(mediaStream)
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream
      }
      setUseCamera(true)
    } catch (err) {
      console.error('Camera access denied:', err)
      alert('Unable to access camera. Please check permissions.')
    }
  }

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop())
      setStream(null)
    }
    setUseCamera(false)
  }

  const capturePhoto = () => {
    const canvas = canvasRef.current
    const video = videoRef.current
    
    if (canvas && video) {
      canvas.width = video.videoWidth
      canvas.height = video.videoHeight
      const ctx = canvas.getContext('2d')
      ctx.drawImage(video, 0, 0)
      
      const imageData = canvas.toDataURL('image/jpeg')
      setNewEvent({ ...newEvent, image: imageData })
      stopCamera()
    }
  }

  const handleFileUpload = (e) => {
    const file = e.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setNewEvent({ ...newEvent, image: reader.result })
      }
      reader.readAsDataURL(file)
    }
  }

  return (
    <div>
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Upcoming Events</h1>
        <div className="flex items-center space-x-4">
          <button
            onClick={() => {
              if (!authAPI.isAuthenticated()) {
                alert('Please login to add events!')
                return
              }
              setShowForm(!showForm)
            }}
            className="bg-black text-white px-6 py-2 rounded hover:bg-gray-800 transition-colors font-medium"
          >
            {showForm ? 'Cancel' : '+ Add Event'}
          </button>
          <Link to="/home" className="text-gray-600 hover:text-black">
            Back to Home
          </Link>
        </div>
      </div>

      {/* Add New Event Form */}
      {showForm && (
        <div className="bg-white rounded-lg border border-gray-200 p-8 mb-12">
          <h2 className="text-2xl font-bold mb-6">Add New Event</h2>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Title Input */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Event Title *
              </label>
              <input
                type="text"
                placeholder="Event title"
                value={newEvent.title}
                onChange={(e) => setNewEvent({ ...newEvent, title: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-gray-400"
                required
              />
            </div>

            {/* Description Textarea */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description *
              </label>
              <textarea
                placeholder="Event description"
                rows="4"
                value={newEvent.description}
                onChange={(e) => setNewEvent({ ...newEvent, description: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-gray-400 resize-none"
                required
              ></textarea>
            </div>

            {/* Date Input */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Event Date *
              </label>
              <input
                type="date"
                value={newEvent.date}
                onChange={(e) => setNewEvent({ ...newEvent, date: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-gray-400"
                required
              />
            </div>

            {/* Image Upload Section */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Event Image (Optional)
              </label>
              
              {!newEvent.image && !useCamera && (
                <div className="flex space-x-4">
                  <button
                    type="button"
                    onClick={startCamera}
                    className="flex items-center space-x-2 px-6 py-3 border border-gray-300 rounded hover:bg-gray-50 transition-colors"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <span>Take Photo</span>
                  </button>
                  
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="flex items-center space-x-2 px-6 py-3 border border-gray-300 rounded hover:bg-gray-50 transition-colors"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                    </svg>
                    <span>Upload Image</span>
                  </button>
                  
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                </div>
              )}

              {/* Camera View */}
              {useCamera && (
                <div className="space-y-4">
                  <video
                    ref={videoRef}
                    autoPlay
                    playsInline
                    className="w-full max-w-md rounded border border-gray-300"
                  />
                  <div className="flex space-x-4">
                    <button
                      type="button"
                      onClick={capturePhoto}
                      className="px-6 py-2 bg-black text-white rounded hover:bg-gray-800 transition-colors"
                    >
                      Capture Photo
                    </button>
                    <button
                      type="button"
                      onClick={stopCamera}
                      className="px-6 py-2 border border-gray-300 rounded hover:bg-gray-50 transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}

              {/* Image Preview */}
              {newEvent.image && (
                <div className="mt-4">
                  <img 
                    src={newEvent.image} 
                    alt="Event preview" 
                    className="max-w-md rounded border border-gray-300"
                  />
                  <button
                    type="button"
                    onClick={() => setNewEvent({ ...newEvent, image: '' })}
                    className="mt-2 text-red-600 hover:text-red-800"
                  >
                    Remove Image
                  </button>
                </div>
              )}

              <canvas ref={canvasRef} className="hidden" />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-black text-white py-3 rounded hover:bg-gray-800 transition-colors font-medium disabled:bg-gray-400"
            >
              {loading ? 'Adding Event...' : 'Add Event'}
            </button>
          </form>
        </div>
      )}

      {/* Events List */}
      {events.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-lg border border-gray-200">
          <div className="text-gray-400 mb-4">
            <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
          <p className="text-gray-600 text-lg mb-4">No events yet</p>
          <button
            onClick={() => {
              if (!authAPI.isAuthenticated()) {
                alert('Please login to add events!')
                return
              }
              setShowForm(true)
            }}
            className="text-blue-600 hover:text-blue-800 font-medium"
          >
            Add the first event →
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {events.map(event => (
            <div key={event.id} className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start">
                <div className="flex-grow">
                  {event.image && (
                    <img 
                      src={event.image} 
                      alt={event.title}
                      className="w-full max-w-md mb-4 rounded border border-gray-200"
                    />
                  )}
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex-grow">
                      <h3 className="font-bold text-lg">{event.title}</h3>
                      <span className="text-sm text-gray-500">
                        by {event.organizer_name || 'Unknown'}
                      </span>
                    </div>
                    <span className="text-sm text-gray-600 ml-4">
                      📅 {new Date(event.date).toLocaleDateString('en-US', { 
                        month: 'short', 
                        day: 'numeric', 
                        year: 'numeric' 
                      })}
                    </span>
                  </div>
                  <p className="text-gray-600">{event.description}</p>
                </div>
                
                {authAPI.isAuthenticated() && (
                  <button
                    onClick={() => handleDelete(event.id, event.title)}
                    className="ml-4 p-2 text-red-600 hover:bg-red-50 rounded transition-colors"
                    title="Delete event"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
