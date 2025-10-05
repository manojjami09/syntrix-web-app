import React from 'react'
import { Link } from 'react-router-dom'

export default function Home() {
  const features = [
    {
      title: 'Lost & Found',
      description: 'Easily report and find lost items across campus.',
      image: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=400&h=250&fit=crop',
      buttonText: 'Find Items',
      link: '/lost-found'
    },
    {
      title: 'Campus Food Tracker',
      description: 'Real-time updates on canteen menu and availability.',
      image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&h=250&fit=crop',
      buttonText: 'Check Menu',
      link: '/canteen'
    },
    {
      title: 'Resources',
      description: 'Access study materials and academic resources.',
      image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=250&fit=crop',
      buttonText: 'Browse Resources',
      link: '/resources'
    },
    {
      title: 'Upcoming Events',
      description: 'Stay updated with campus events and activities.',
      image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=400&h=250&fit=crop',
      buttonText: 'View Events',
      link: '/events'
    },
    {
      title: 'Daily Schedule',
      description: 'Keep track of your classes and activities.',
      image: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=400&h=250&fit=crop',
      buttonText: 'View Schedule',
      link: '/schedule'
    }
  ]

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-black text-white">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-60"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1200&h=600&fit=crop')"
          }}
        ></div>
        <div className="relative max-w-7xl mx-auto px-6 py-32">
          <div className="max-w-2xl">
            <h1 className="text-5xl font-bold mb-4 leading-tight">
              Syntrix - College Life<br />Made Simple
            </h1>
            <p className="text-xl text-gray-300 mb-8">
              Your all-in-one platform for managing campus life efficiently and effectively.
            </p>
          </div>
          {/* Scroll Down Arrow */}
          <div 
            className="absolute bottom-8 left-1/2 transform -translate-x-1/2 cursor-pointer"
            onClick={() => document.getElementById('hub')?.scrollIntoView({ behavior: 'smooth' })}
          >
            <svg className="w-8 h-8 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="hub" className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">Explore Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
              {/* Feature Image */}
              <div className="h-48 bg-gray-200 overflow-hidden">
                <img 
                  src={feature.image} 
                  alt={feature.title}
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Feature Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-gray-600 mb-4">{feature.description}</p>
                <Link 
                  to={feature.link}
                  className="block w-full text-center border border-gray-300 text-gray-700 py-2 rounded hover:bg-gray-50 transition-colors font-medium"
                >
                  {feature.buttonText}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
