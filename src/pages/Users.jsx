// src/pages/Users.jsx
import React from 'react'
import { Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import axios from 'axios'

async function fetchUsers() {
  const { data } = await axios.get('https://jsonplaceholder.typicode.com/users')
  return data
}

export default function Users() {
  const { data: users, isLoading, isError, error } = useQuery({
    queryKey: ['users'],
    queryFn: fetchUsers,
    staleTime: 1000 * 60 * 5,
  })

  if (isLoading) return <div className="p-6">Loading users...</div>
  if (isError) return <div className="p-6 text-red-600">Error: {error?.message || String(error)}</div>

  return (
    <div className="min-h-screen p-6 bg-gray-50">
      <h2 className="text-2xl font-bold mb-4">Users</h2>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {users.map((u) => (
          <div key={u.id} className="bg-white p-4 rounded shadow">
            <h3 className="font-semibold">{u.name}</h3>
            <p className="text-sm text-gray-500">{u.email}</p>
            <p className="text-sm text-gray-500">{u.company?.name}</p>
            <Link to={`/users/${u.id}`} className="mt-3 inline-block text-blue-600">
              View details
            </Link>
          </div>
        ))}
      </div>
    </div>
  )
}
