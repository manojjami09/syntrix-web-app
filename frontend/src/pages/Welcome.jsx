import React from 'react'
import { Link } from 'react-router-dom'

export default function Welcome() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center px-6">
      <div className="max-w-4xl w-full">
        {/* Main Welcome Card */}
        <div className="bg-white rounded-2xl shadow-xl p-12 text-center">
          {/* Logo */}
          <div className="mb-8">
            <div className="border-4 border-black px-8 py-3 rounded inline-block">
              <span className="text-4xl font-bold tracking-wider">SYNTRIX</span>
            </div>
          </div>

          {/* Heading */}
          <h1 className="text-5xl font-bold mb-4">College Life Made Simple</h1>
          <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
            Your all-in-one campus companion for managing lost items, checking canteen menus, 
            discovering events, accessing resources, and viewing schedules.
          </p>

          {/* Features Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mb-12">
            <div className="p-4 bg-gray-50 rounded-lg">
              <div className="text-3xl mb-2">🔍</div>
              <div className="font-semibold">Lost & Found</div>
            </div>
            <div className="p-4 bg-gray-50 rounded-lg">
              <div className="text-3xl mb-2">🍽️</div>
              <div className="font-semibold">Canteen</div>
            </div>
            <div className="p-4 bg-gray-50 rounded-lg">
              <div className="text-3xl mb-2">🎉</div>
              <div className="font-semibold">Events</div>
            </div>
            <div className="p-4 bg-gray-50 rounded-lg">
              <div className="text-3xl mb-2">📚</div>
              <div className="font-semibold">Resources</div>
            </div>
            <div className="p-4 bg-gray-50 rounded-lg">
              <div className="text-3xl mb-2">📅</div>
              <div className="font-semibold">Schedule</div>
            </div>
            <div className="p-4 bg-gray-50 rounded-lg">
              <div className="text-3xl mb-2">👤</div>
              <div className="font-semibold">Profile</div>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link 
              to="/signup"
              className="w-full sm:w-auto bg-black text-white px-10 py-4 rounded-lg hover:bg-gray-800 transition-colors font-semibold text-lg"
            >
              Get Started - Sign Up
            </Link>
            <Link 
              to="/login"
              className="w-full sm:w-auto bg-white text-black px-10 py-4 rounded-lg border-2 border-black hover:bg-gray-50 transition-colors font-semibold text-lg"
            >
              Already have an account? Login
            </Link>
          </div>
        </div>

        {/* Footer Info */}
        <div className="text-center mt-8 text-gray-600">
          <p className="text-sm">
            © 2025 Syntrix. Made for students, by students. 🎓
          </p>
        </div>
      </div>
    </div>
  )
}
