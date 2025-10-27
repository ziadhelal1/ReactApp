// src/pages/UserDetails.jsx
import React, { useEffect, useMemo, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import axios from 'axios'

const TODOS_OVERRIDES_KEY = 'todos_overrides_v1' // localStorage key for overrides

// fetchers (v5 style: receive an object with queryKey)
const fetchUser = async ({ queryKey }) => {
  const id = queryKey[1]
  const { data } = await axios.get(`https://jsonplaceholder.typicode.com/users/${id}`)
  return data
}
const fetchUserPosts = async ({ queryKey }) => {
  const userId = queryKey[1]
  const { data } = await axios.get(`https://jsonplaceholder.typicode.com/posts`, {
    params: { userId },
  })
  return data
}
const fetchUserTodos = async ({ queryKey }) => {
  const userId = queryKey[1]
  const { data } = await axios.get(`https://jsonplaceholder.typicode.com/todos`, {
    params: { userId },
  })
  return data
}

function loadOverrides() {
  try {
    const raw = localStorage.getItem(TODOS_OVERRIDES_KEY)
    return raw ? JSON.parse(raw) : {}
  } catch {
    return {}
  }
}
function saveOverrides(obj) {
  try {
    localStorage.setItem(TODOS_OVERRIDES_KEY, JSON.stringify(obj))
  } catch {}
}

export default function UserDetails() {
  const { id } = useParams()
  const userId = id

  const { data: user, isLoading: userLoading, isError: userError } = useQuery({
    queryKey: ['user', userId],
    queryFn: fetchUser,
    enabled: !!userId,
  })

  const { data: posts, isLoading: postsLoading, isError: postsError } = useQuery({
    queryKey: ['posts', userId],
    queryFn: fetchUserPosts,
    enabled: !!userId,
  })

  const { data: todos, isLoading: todosLoading, isError: todosError } = useQuery({
    queryKey: ['todos', userId],
    queryFn: fetchUserTodos,
    enabled: !!userId,
  })

  // overrides map: { [todoId]: boolean } to store toggles done/undone
  const [overrides, setOverrides] = useState(() => loadOverrides())

  useEffect(() => {
    saveOverrides(overrides)
  }, [overrides])

  const mergedTodos = useMemo(() => {
    if (!todos) return []
    return todos.map((t) => {
      if (Object.prototype.hasOwnProperty.call(overrides, t.id)) {
        return { ...t, completed: overrides[t.id] }
      }
      return t
    })
  }, [todos, overrides])

  function toggleTodo(todoId) {
    setOverrides((prev) => {
      const current = prev[todoId] ?? todos?.find((t) => t.id === todoId)?.completed ?? false
      const next = { ...prev, [todoId]: !current }
      return next
    })
  }

  if (userLoading || postsLoading || todosLoading) {
    return <div className="p-6">Loading user data...</div>
  }

  if (userError || postsError || todosError) {
    return (
      <div className="p-6 text-red-600">
        Error loading user data. Please check console/network and try again.
      </div>
    )
  }

  if (!user) {
    return <div className="p-6 text-red-600">User not found</div>
  }

  return (
    <div className="min-h-screen p-6 bg-gray-50">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">{user.name}</h2>
          <p className="text-sm text-gray-600">{user.email} • {user.phone}</p>
          <p className="text-sm text-gray-600">{user.company?.name}</p>
        </div>
        <div className="space-x-2">
          <Link to="/users" className="text-blue-600">Back to users</Link>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Posts */}
        <section className="bg-white p-4 rounded shadow">
          <h3 className="font-semibold mb-3">Posts ({posts?.length ?? 0})</h3>
          {posts && posts.length > 0 ? (
            <ul className="space-y-3">
              {posts.map((p) => (
                <li key={p.id} className="border p-3 rounded">
                  <h4 className="font-medium">{p.title}</h4>
                  <p className="text-sm text-gray-600">{p.body}</p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-gray-500">No posts</p>
          )}
        </section>

        {/* Todos */}
        <section className="bg-white p-4 rounded shadow">
          <h3 className="font-semibold mb-3">To-dos ({mergedTodos.length})</h3>
          {mergedTodos && mergedTodos.length > 0 ? (
            <ul className="space-y-2">
              {mergedTodos.map((t) => (
                <li
                  key={t.id}
                  className={`flex items-center justify-between p-2 rounded border ${
                    t.completed ? 'bg-green-50' : ''
                  }`}
                >
                  <label className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={!!t.completed}
                      onChange={() => toggleTodo(t.id)}
                      className="w-4 h-4"
                    />
                    <span className={`${t.completed ? 'line-through text-green-700' : ''}`}>
                      {t.title}
                    </span>
                  </label>
                  <span className="text-xs text-gray-500">{t.completed ? 'Done' : 'Pending'}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-gray-500">No todos</p>
          )}
        </section>
      </div>
    </div>
  )
}
