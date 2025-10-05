import React, { useEffect, useState } from 'react'
import api from '../services/api'

export default function Profile() {
  const [user, setUser] = useState(null)

  useEffect(() => {
    api.get('/user/1').then(res => setUser(res.data)).catch(() => {})
  }, [])

  if (!user) return <div>Loading profile...</div>

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Profile</h2>
      <div className="bg-white p-4 rounded shadow">
        <div className="flex items-center space-x-4">
          <img src={user.photo} alt="avatar" className="w-20 h-20 rounded-full" />
          <div>
            <div className="font-semibold">{user.name}</div>
            <div className="text-sm">Roll: {user.roll}</div>
            <div className="text-sm">Section: {user.section}</div>
          </div>
        </div>
        <div className="mt-4">
          <h4 className="font-semibold">My Posts</h4>
          <ul className="list-disc pl-5">
            {user.posts.map(p => <li key={p.id}>{p.title}</li>)}
          </ul>
        </div>
      </div>
    </div>
  )
}
