import React, { useEffect, useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import { lostFoundAPI } from '../services/api'

export default function LostFound() {
  const [items, setItems] = useState([])
  const [newItem, setNewItem] = useState({ 
    title: '', 
    description: '', 
    category: 'Other',
    location: '',
    contact: '',
    image: null 
  })
  const [imagePreview, setImagePreview] = useState(null)
  const [showCamera, setShowCamera] = useState(false)
  const videoRef = useRef(null)
  const canvasRef = useRef(null)
  const fileInputRef = useRef(null)

  useEffect(() => {
    loadItems()
  }, [])

  const loadItems = async () => {
    try {
      const res = await lostFoundAPI.getAll()
      setItems(res.data)
    } catch (err) {
      console.error('Failed to load items:', err)
    }
  }

  const handleDelete = async (id, title) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${title}"?\n\nThis action cannot be undone. Click OK if the item has been found.`
    )
    
    if (confirmed) {
      try {
        await lostFoundAPI.delete(id)
        // Remove from local state
        setItems(items.filter(item => item.id !== id))
        alert('Item deleted successfully!')
      } catch (err) {
        console.error('Failed to delete item:', err)
        alert('Failed to delete item. Please try again.')
      }
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      // Create item with all details
      const itemToSubmit = {
        title: newItem.title,
        description: newItem.description,
        category: newItem.category,
        location: newItem.location,
        contact: newItem.contact,
        image: imagePreview // Store the base64 image
      }
      
      const response = await lostFoundAPI.create(itemToSubmit)
      
      // Reset form
      setNewItem({ 
        title: '', 
        description: '', 
        category: 'Other',
        location: '',
        contact: '',
        image: null 
      })
      setImagePreview(null)
      
      // Reload items to show the new one
      await loadItems()
      
      alert('Item reported successfully!')
    } catch (err) {
      console.error('Failed to create item:', err)
      alert('Failed to submit item. Please try again.')
    }
  }

  // Camera functionality
  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'environment' } 
      })
      if (videoRef.current) {
        videoRef.current.srcObject = stream
        setShowCamera(true)
      }
    } catch (err) {
      console.error('Error accessing camera:', err)
      alert('Could not access camera. Please check permissions.')
    }
  }

  const capturePhoto = () => {
    if (canvasRef.current && videoRef.current) {
      const canvas = canvasRef.current
      const video = videoRef.current
      
      canvas.width = video.videoWidth
      canvas.height = video.videoHeight
      canvas.getContext('2d').drawImage(video, 0, 0)
      
      const imageData = canvas.toDataURL('image/jpeg')
      setImagePreview(imageData)
      
      // Stop camera
      stopCamera()
    }
  }

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      videoRef.current.srcObject.getTracks().forEach(track => track.stop())
      setShowCamera(false)
    }
  }

  // File upload functionality
  const handleFileUpload = (e) => {
    const file = e.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setImagePreview(reader.result)
      }
      reader.readAsDataURL(file)
    }
  }

  const triggerFileUpload = () => {
    fileInputRef.current.click()
  }

  return (
    <div>
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Lost & Found</h1>
        <Link to="/home" className="text-gray-600 hover:text-black">
          Back to Home
        </Link>
      </div>

      {/* Report Lost Item Form */}
      <div className="bg-white rounded-lg border border-gray-200 p-8 mb-12">
        <h2 className="text-2xl font-bold mb-6">Report Lost Item</h2>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Title Input */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Title
            </label>
            <input
              type="text"
              placeholder="Item name"
              value={newItem.title}
              onChange={(e) => setNewItem({ ...newItem, title: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-gray-400"
              required
            />
          </div>

          {/* Description Textarea */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description
            </label>
            <textarea
              placeholder="Describe the item"
              rows="4"
              value={newItem.description}
              onChange={(e) => setNewItem({ ...newItem, description: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-gray-400 resize-none"
              required
            ></textarea>
          </div>

          {/* Category, Location, Contact */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Category
              </label>
              <select
                value={newItem.category}
                onChange={(e) => setNewItem({ ...newItem, category: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-gray-400"
              >
                <option>Wallets</option>
                <option>Keys</option>
                <option>Books</option>
                <option>Electronics</option>
                <option>ID Cards</option>
                <option>Bags</option>
                <option>Other</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Location
              </label>
              <input
                type="text"
                placeholder="Where found/lost"
                value={newItem.location}
                onChange={(e) => setNewItem({ ...newItem, location: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-gray-400"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Contact
              </label>
              <input
                type="text"
                placeholder="Email or phone"
                value={newItem.contact}
                onChange={(e) => setNewItem({ ...newItem, contact: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-gray-400"
                required
              />
            </div>
          </div>

          {/* Photo Upload Buttons */}
          <div className="space-y-4">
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
                onClick={triggerFileUpload}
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

            {/* Camera View */}
            {showCamera && (
              <div className="space-y-2">
                <video 
                  ref={videoRef} 
                  autoPlay 
                  className="w-full max-w-md rounded border border-gray-300"
                />
                <div className="flex space-x-2">
                  <button
                    type="button"
                    onClick={capturePhoto}
                    className="px-4 py-2 bg-black text-white rounded hover:bg-gray-800"
                  >
                    Capture
                  </button>
                  <button
                    type="button"
                    onClick={stopCamera}
                    className="px-4 py-2 border border-gray-300 rounded hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}

            {/* Image Preview */}
            {imagePreview && (
              <div className="space-y-2">
                <p className="text-sm font-medium text-gray-700">Image Preview:</p>
                <div className="relative inline-block">
                  <img 
                    src={imagePreview} 
                    alt="Preview" 
                    className="max-w-xs rounded border border-gray-300"
                  />
                  <button
                    type="button"
                    onClick={() => setImagePreview(null)}
                    className="absolute top-2 right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center hover:bg-red-600"
                  >
                    ✕
                  </button>
                </div>
              </div>
            )}

            <canvas ref={canvasRef} className="hidden" />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-black text-white py-3 rounded hover:bg-gray-800 transition-colors font-medium"
          >
            Submit Report
          </button>
        </form>
      </div>

      {/* Lost Items Section */}
      <div>
        <h2 className="text-2xl font-bold mb-6">Lost Items</h2>
        
        {items.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            No lost items reported
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map(item => (
              <div key={item.id} className="bg-white rounded-lg border border-gray-200 overflow-hidden">
                {/* Item Image */}
                {item.image && (
                  <div className="h-48 bg-gray-100">
                    <img 
                      src={item.image} 
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                
                {/* Item Details */}
                <div className="p-6">
                  <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                  {item.description && (
                    <p className="text-sm text-gray-700 mb-3">{item.description}</p>
                  )}
                  <div className="space-y-1 mb-4">
                    <p className="text-sm text-gray-600">
                      <span className="font-medium">Category:</span> {item.category || 'Other'}
                    </p>
                    <p className="text-sm text-gray-600">
                      <span className="font-medium">Location:</span> {item.location || 'Not specified'}
                    </p>
                    <p className="text-sm text-gray-600">
                      <span className="font-medium">Contact:</span> {item.contact || 'Not provided'}
                    </p>
                  </div>
                  
                  {/* Delete Button */}
                  <button
                    onClick={() => handleDelete(item.id, item.title)}
                    className="w-full bg-green-600 text-white py-2 px-4 rounded hover:bg-green-700 transition-colors font-medium flex items-center justify-center gap-2"
                    title="Mark as found and delete"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Item Found - Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
