import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { resourcesAPI } from '../services/api'
import { authAPI } from '../services/auth'

export default function Resources() {
  const [resources, setResources] = useState([])
  const [activeTab, setActiveTab] = useState('All')
  const [showForm, setShowForm] = useState(false)
  const [loading, setLoading] = useState(false)
  const [newResource, setNewResource] = useState({
    title: '',
    description: '',
    department: '',
    semester: '',
    subject: '',
    url: '',
    file_type: 'pdf'
  })

  const tabs = ['All', 'CSE', 'ECE', 'EEE', 'MECH', 'CIVIL', 'Mathematics', 'Physics', 'Chemistry']
  const fileTypes = ['pdf', 'doc', 'docx', 'ppt', 'pptx', 'zip', 'other']

  useEffect(() => {
    fetchResources()
  }, [])

  const fetchResources = async () => {
    try {
      const res = await resourcesAPI.getAll()
      setResources(res.data)
    } catch (error) {
      console.error('Error fetching resources:', error)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!authAPI.isAuthenticated()) {
      alert('Please login to upload resources!')
      return
    }

    setLoading(true)
    try {
      const res = await resourcesAPI.create(newResource)
      
      // Add new resource to the list
      setResources([res.data, ...resources])
      
      // Reset form
      setNewResource({
        title: '',
        description: '',
        department: '',
        semester: '',
        subject: '',
        url: '',
        file_type: 'pdf'
      })
      setShowForm(false)
      alert('Resource uploaded successfully!')
    } catch (error) {
      console.error('Error uploading resource:', error)
      alert(error.response?.data?.error || 'Failed to upload resource')
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id, title) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${title}"?\n\nThis action cannot be undone.`
    )
    
    if (!confirmed) return

    try {
      await resourcesAPI.delete(id)
      
      // Remove resource from list
      setResources(resources.filter(r => r.id !== id))
      alert('Resource deleted successfully!')
    } catch (error) {
      console.error('Error deleting resource:', error)
      alert(error.response?.data?.error || 'Failed to delete resource')
    }
  }

  const handleDownload = (url, title) => {
    // Open URL in new tab for download
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  // Filter resources by active tab
  const filteredResources = activeTab === 'All' 
    ? resources 
    : resources.filter(r => 
        r.department?.toLowerCase().includes(activeTab.toLowerCase()) ||
        r.subject?.toLowerCase().includes(activeTab.toLowerCase())
      )

  return (
    <div>
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Academic Resources</h1>
        <div className="flex gap-4 items-center">
          <button
            onClick={() => setShowForm(!showForm)}
            className="bg-black text-white px-6 py-2 rounded hover:bg-gray-800 transition-colors font-medium"
          >
            {showForm ? 'Cancel' : '+ Upload Resource'}
          </button>
          <Link to="/home" className="text-gray-600 hover:text-black">
            Back to Home
          </Link>
        </div>
      </div>

      {/* Upload Form */}
      {showForm && (
        <div className="bg-white rounded-lg border border-gray-200 p-8 mb-8">
          <h2 className="text-2xl font-bold mb-6">Upload New Resource</h2>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Resource Title *"
                value={newResource.title}
                onChange={(e) => setNewResource({ ...newResource, title: e.target.value })}
                className="px-4 py-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-gray-400"
                required
              />
              <input
                type="text"
                placeholder="Subject (e.g., Data Structures)"
                value={newResource.subject}
                onChange={(e) => setNewResource({ ...newResource, subject: e.target.value })}
                className="px-4 py-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-gray-400"
              />
            </div>

            <textarea
              placeholder="Description (optional)"
              value={newResource.description}
              onChange={(e) => setNewResource({ ...newResource, description: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-gray-400"
              rows="3"
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <select
                value={newResource.department}
                onChange={(e) => setNewResource({ ...newResource, department: e.target.value })}
                className="px-4 py-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-gray-400"
              >
                <option value="">Select Department</option>
                <option value="CSE">Computer Science (CSE)</option>
                <option value="ECE">Electronics (ECE)</option>
                <option value="EEE">Electrical (EEE)</option>
                <option value="MECH">Mechanical (MECH)</option>
                <option value="CIVIL">Civil Engineering</option>
                <option value="Mathematics">Mathematics</option>
                <option value="Physics">Physics</option>
                <option value="Chemistry">Chemistry</option>
                <option value="General">General</option>
              </select>

              <input
                type="text"
                placeholder="Semester (e.g., 5)"
                value={newResource.semester}
                onChange={(e) => setNewResource({ ...newResource, semester: e.target.value })}
                className="px-4 py-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-gray-400"
              />

              <select
                value={newResource.file_type}
                onChange={(e) => setNewResource({ ...newResource, file_type: e.target.value })}
                className="px-4 py-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-gray-400"
              >
                <option value="pdf">PDF</option>
                <option value="doc">Word (DOC)</option>
                <option value="docx">Word (DOCX)</option>
                <option value="ppt">PowerPoint (PPT)</option>
                <option value="pptx">PowerPoint (PPTX)</option>
                <option value="zip">ZIP Archive</option>
                <option value="other">Other</option>
              </select>
            </div>

            <input
              type="url"
              placeholder="Resource URL * (Google Drive, Dropbox, etc.)"
              value={newResource.url}
              onChange={(e) => setNewResource({ ...newResource, url: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-gray-400"
              required
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-black text-white py-3 rounded hover:bg-gray-800 transition-colors font-medium disabled:bg-gray-400"
            >
              {loading ? 'Uploading...' : 'Upload Resource'}
            </button>
          </form>
        </div>
      )}

      {/* Tab Navigation */}
      <div className="flex flex-wrap gap-2 mb-8">
        {tabs.map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-6 py-2 rounded-full font-medium transition-colors ${
              activeTab === tab
                ? 'bg-black text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Resources Count */}
      <h2 className="text-xl font-bold mb-6">
        {activeTab === 'All' ? 'All Resources' : `${activeTab} Resources`} ({filteredResources.length})
      </h2>

      {/* Resources Grid */}
      {filteredResources.length === 0 ? (
        <div className="text-center py-12 text-gray-500">
          <svg className="w-16 h-16 mx-auto mb-4 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          <p>No resources available for {activeTab === 'All' ? 'any category' : activeTab}</p>
          <button
            onClick={() => setShowForm(true)}
            className="mt-4 text-blue-600 hover:text-blue-800 font-medium"
          >
            Upload the first resource →
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredResources.map(r => (
            <div key={r.id} className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-lg transition-shadow">
              {/* File Type Badge */}
              <div className="flex justify-between items-start mb-3">
                <span className="text-xs font-semibold uppercase bg-blue-100 text-blue-700 px-2 py-1 rounded">
                  {r.file_type || 'PDF'}
                </span>
                {r.uploader_name && (
                  <span className="text-xs text-gray-500">
                    by {r.uploader_name}
                  </span>
                )}
              </div>

              {/* Title */}
              <h3 className="font-bold text-lg mb-2 line-clamp-2">{r.title}</h3>

              {/* Description */}
              {r.description && (
                <p className="text-sm text-gray-600 mb-3 line-clamp-2">{r.description}</p>
              )}

              {/* Meta Info */}
              <div className="text-sm text-gray-500 mb-4 space-y-1">
                {r.department && <div>📚 {r.department}</div>}
                {r.semester && <div>🎓 Semester {r.semester}</div>}
                {r.subject && <div>📖 {r.subject}</div>}
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2">
                <button
                  onClick={() => handleDownload(r.url, r.title)}
                  className="flex-1 bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 transition-colors font-medium flex items-center justify-center gap-2"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                  Download
                </button>
                <button
                  onClick={() => handleDelete(r.id, r.title)}
                  className="bg-red-500 text-white py-2 px-4 rounded hover:bg-red-600 transition-colors flex items-center justify-center"
                  title="Delete Resource"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
