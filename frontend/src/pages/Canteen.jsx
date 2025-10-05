import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { canteenAPI } from '../services/api'
import { authAPI } from '../services/auth'

export default function Canteen() {
  const [menu, setMenu] = useState([])
  const [newItem, setNewItem] = useState({ 
    name: '', 
    description: '', 
    price: '', 
    category: '',
    available: true 
  })
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    fetchMenu()
  }, [])

  const fetchMenu = async () => {
    try {
      const res = await canteenAPI.getMenu()
      setMenu(res.data)
    } catch (error) {
      console.error('Error fetching menu:', error)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!authAPI.isAuthenticated()) {
      alert('Please login to add items!')
      return
    }

    setLoading(true)
    try {
      const res = await canteenAPI.create(newItem)
      
      // Add new item to the menu
      setMenu([res.data, ...menu])
      
      // Reset form
      setNewItem({ name: '', description: '', price: '', category: '', available: true })
      alert('Item added successfully!')
    } catch (error) {
      console.error('Error adding item:', error)
      alert(error.response?.data?.error || 'Failed to add item')
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id, name) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${name}"?\n\nThis action cannot be undone.`
    )
    
    if (!confirmed) return

    try {
      await canteenAPI.delete(id)
      
      // Remove item from menu
      setMenu(menu.filter(item => item.id !== id))
      alert('Item deleted successfully!')
    } catch (error) {
      console.error('Error deleting item:', error)
      alert(error.response?.data?.error || 'Failed to delete item')
    }
  }

  return (
    <div>
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Canteen Food Tracker</h1>
        <Link to="/home" className="text-gray-600 hover:text-black">
          Back to Home
        </Link>
      </div>

      {/* Add New Item Form */}
      <div className="bg-white rounded-lg border border-gray-200 p-8 mb-12">
        <h2 className="text-2xl font-bold mb-6">Add New Menu Item</h2>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Item Name (e.g., Sambar Rice)"
              value={newItem.name}
              onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
              className="px-4 py-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-gray-400"
              required
            />
            <input
              type="text"
              placeholder="Category (e.g., Main Course, Snacks)"
              value={newItem.category}
              onChange={(e) => setNewItem({ ...newItem, category: e.target.value })}
              className="px-4 py-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-gray-400"
            />
          </div>
          
          <textarea
            placeholder="Description (optional)"
            value={newItem.description}
            onChange={(e) => setNewItem({ ...newItem, description: e.target.value })}
            className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-gray-400"
            rows="2"
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="number"
              step="0.01"
              placeholder="Price (₹)"
              value={newItem.price}
              onChange={(e) => setNewItem({ ...newItem, price: e.target.value })}
              className="px-4 py-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-gray-400"
              required
            />
            <label className="flex items-center px-4 py-3 border border-gray-300 rounded cursor-pointer">
              <input
                type="checkbox"
                checked={newItem.available}
                onChange={(e) => setNewItem({ ...newItem, available: e.target.checked })}
                className="mr-3 w-5 h-5"
              />
              <span className="text-gray-700">Available</span>
            </label>
          </div>
          
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-black text-white py-3 rounded hover:bg-gray-800 transition-colors font-medium disabled:bg-gray-400"
          >
            {loading ? 'Adding...' : 'Add Item'}
          </button>
        </form>
      </div>

      {/* Menu Items */}
      <h2 className="text-2xl font-bold mb-6">Current Menu ({menu.length} items)</h2>
      
      {menu.length === 0 ? (
        <div className="text-center py-12 text-gray-500">
          <p>No menu items yet. Add your first item above!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {menu.map(item => (
            <div key={item.id} className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-lg transition-shadow">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="font-bold text-lg">{item.name}</h3>
                  {item.category && (
                    <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded mt-1 inline-block">
                      {item.category}
                    </span>
                  )}
                </div>
                <div className="text-lg font-bold text-green-600">
                  ₹{parseFloat(item.price).toFixed(2)}
                </div>
              </div>
              
              {item.description && (
                <p className="text-sm text-gray-600 mb-3">{item.description}</p>
              )}
              
              <div className="flex justify-between items-center text-sm mb-4">
                <div className={item.available ? 'text-green-600' : 'text-red-600'}>
                  {item.available ? '✓ Available' : '✗ Unavailable'}
                </div>
                <div className="text-gray-600">
                  ⭐ {item.rating ? parseFloat(item.rating).toFixed(1) : 'N/A'}
                  {item.rating_count > 0 && ` (${item.rating_count})`}
                </div>
              </div>
              
              <button
                onClick={() => handleDelete(item.id, item.name)}
                className="w-full bg-red-500 text-white py-2 rounded hover:bg-red-600 transition-colors font-medium flex items-center justify-center gap-2"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
                Delete Item
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
