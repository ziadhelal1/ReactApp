// src/pages/Dashboard.jsx
import React, { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { fetchAllUsers, fetchAllPosts, fetchAllTodos } from '../api'
import StatsBox from '../components/StatsBox'

export default function Dashboard() {
  const {
    data: users,
    isLoading: usersLoading,
    isError: usersError,
  } = useQuery({
    queryKey: ['allUsers'],
    queryFn: fetchAllUsers,
    staleTime: 1000 * 60 * 5,
  })

  const {
    data: posts,
    isLoading: postsLoading,
    isError: postsError,
  } = useQuery({
    queryKey: ['allPosts'],
    queryFn: fetchAllPosts,
    staleTime: 1000 * 60 * 5,
  })

  const {
    data: todos,
    isLoading: todosLoading,
    isError: todosError,
  } = useQuery({
    queryKey: ['allTodos'],
    queryFn: fetchAllTodos,
    staleTime: 1000 * 60 * 5,
  })

  const loading = usersLoading || postsLoading || todosLoading
  const anyError = usersError || postsError || todosError

  const summary = useMemo(() => {
    if (!users || !posts || !todos) return null
    return {
      totalUsers: users.length,
      totalPosts: posts.length,
      totalTodos: todos.length,
      totalCompletedTodos: todos.filter((t) => t.completed).length,
    }
  }, [users, posts, todos])

  return (
    <div>
      {/* Summary */}
      <section className="mb-6">
        {loading ? (
          <div className="p-4 bg-white rounded shadow text-sm text-gray-600">Loading summary...</div>
        ) : anyError ? (
          <div className="p-4 bg-red-50 rounded border border-red-100 text-red-700">
            Error loading summary. Check Analytics page for details.
          </div>
        ) : summary ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
            <StatsBox title="Total users" value={summary.totalUsers} />
            <StatsBox title="Total posts" value={summary.totalPosts} />
            <StatsBox title="Total todos" value={summary.totalTodos} />
            <StatsBox title="Completed todos" value={summary.totalCompletedTodos} />
          </div>
        ) : null}
      </section>

      {/* Cards */}
      <section>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-lg font-semibold mb-2">User & Posts Manager</h3>
            <p className="text-sm text-gray-600 mb-4">Fetch users and manage posts/todos.</p>
            <Link to="/users" className="text-blue-600 text-sm font-medium">Manage Users →</Link>
          </div>

          <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-lg font-semibold mb-2">Note Manager</h3>
            <p className="text-sm text-gray-600 mb-4">Add, delete and categorize notes.</p>
            <Link to="/notes" className="text-blue-600 text-sm font-medium">Open Notes →</Link>
          </div>

          <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-lg font-semibold mb-2">Simple Analytics</h3>
            <p className="text-sm text-gray-600 mb-4">User/posts/todos stats.</p>
            <Link to="/analytics" className="text-blue-600 text-sm font-medium">View Analytics →</Link>
          </div>

          <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition lg:col-span-3">
            <h3 className="text-lg font-semibold mb-2">Weather Widget</h3>
            <p className="text-sm text-gray-600 mb-4">Search a city to get weather.</p>
            <Link to="/weather" className="text-blue-600 text-sm font-medium">Open Weather →</Link>
          </div>
        </div>
      </section>
    </div>
  )
}
