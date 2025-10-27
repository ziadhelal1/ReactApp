// src/pages/Analytics.jsx
import React, { useMemo } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { fetchAllUsers, fetchAllPosts, fetchAllTodos } from '../api'
import StatsBox from '../components/StatsBox'

export default function Analytics() {
  const qc = useQueryClient()

  const {
    data: users,
    isLoading: usersLoading,
    isError: usersError,
    error: usersErrorObj,
  } = useQuery({
    queryKey: ['allUsers'],
    queryFn: fetchAllUsers,
    staleTime: 1000 * 60 * 5,
  })

  const {
    data: posts,
    isLoading: postsLoading,
    isError: postsError,
    error: postsErrorObj,
  } = useQuery({
    queryKey: ['allPosts'],
    queryFn: fetchAllPosts,
    staleTime: 1000 * 60 * 5,
  })

  const {
    data: todos,
    isLoading: todosLoading,
    isError: todosError,
    error: todosErrorObj,
  } = useQuery({
    queryKey: ['allTodos'],
    queryFn: fetchAllTodos,
    staleTime: 1000 * 60 * 5,
  })

  const loading = usersLoading || postsLoading || todosLoading
  const anyError = usersError || postsError || todosError

  // compute stats safely
  const stats = useMemo(() => {
    if (!users || !posts || !todos) return null

    const postsCountByUser = posts.reduce((acc, p) => {
      acc[p.userId] = (acc[p.userId] || 0) + 1
      return acc
    }, {})

    const todosCompletedByUser = todos.reduce((acc, t) => {
      if (t.completed) acc[t.userId] = (acc[t.userId] || 0) + 1
      else acc[t.userId] = acc[t.userId] || 0
      return acc
    }, {})

    const userStats = users.map((u) => ({
      id: u.id,
      username: u.username,
      name: u.name,
      posts: postsCountByUser[u.id] || 0,
      completedTodos: todosCompletedByUser[u.id] || 0,
    }))

    const mostPosts = userStats.reduce((best, cur) => (cur.posts > (best?.posts ?? -1) ? cur : best), null)
    const fewestPosts = userStats.reduce((best, cur) => (best === null || cur.posts < best.posts ? cur : best), null)
    const mostCompletedTodos = userStats.reduce(
      (best, cur) => (cur.completedTodos > (best?.completedTodos ?? -1) ? cur : best),
      null
    )
    const fewestCompletedTodos = userStats.reduce(
      (best, cur) => (best === null || cur.completedTodos < best.completedTodos ? cur : best),
      null
    )

    return {
      totalUsers: users.length,
      mostPosts,
      fewestPosts,
      mostCompletedTodos,
      fewestCompletedTodos,
      userStats,
    }
  }, [users, posts, todos])

  function handleRefresh() {
    // refetch everything
    qc.invalidateQueries({ queryKey: ['allUsers'] })
    qc.invalidateQueries({ queryKey: ['allPosts'] })
    qc.invalidateQueries({ queryKey: ['allTodos'] })
  }

  // Defensive render
  if (loading) {
    return <div className="p-6">Loading analytics...</div>
  }

  if (anyError) {
    return (
      <div className="p-6">
        <h2 className="text-xl font-bold mb-2">Error loading analytics</h2>
        <div className="mb-4 text-sm text-red-600">
          {usersError && <div>Users error: {usersErrorObj?.message || String(usersErrorObj)}</div>}
          {postsError && <div>Posts error: {postsErrorObj?.message || String(postsErrorObj)}</div>}
          {todosError && <div>Todos error: {todosErrorObj?.message || String(todosErrorObj)}</div>}
        </div>

        <button onClick={handleRefresh} className="px-3 py-1 bg-blue-600 text-white rounded">
          Retry
        </button>

        <div className="mt-4 text-xs text-gray-500">
          Also check browser console (F12) and Network tab for failed requests.
        </div>
      </div>
    )
  }

  if (!stats) {
    return (
      <div className="p-6">
        <h2 className="text-xl font-bold mb-2">No analytics</h2>
        <p className="text-sm text-gray-500">Data didn't load correctly. Try Refresh.</p>
        <button onClick={handleRefresh} className="mt-3 px-3 py-1 bg-blue-600 text-white rounded">
          Refresh
        </button>
      </div>
    )
  }

  return (
    <div className="min-h-screen p-6 bg-gray-50">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold">Simple Analytics</h2>
        <div>
          <button onClick={handleRefresh} className="px-3 py-1 bg-blue-600 text-white rounded">
            Refresh data
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatsBox title="Total users" value={stats.totalUsers} />
        <StatsBox
          title="Most posts"
          value={`${stats.mostPosts?.username ?? '—'} (${stats.mostPosts?.posts ?? 0})`}
          subtitle={stats.mostPosts?.name}
        />
        <StatsBox
          title="Fewest posts"
          value={`${stats.fewestPosts?.username ?? '—'} (${stats.fewestPosts?.posts ?? 0})`}
          subtitle={stats.fewestPosts?.name}
        />
        <StatsBox
          title="Most completed todos"
          value={`${stats.mostCompletedTodos?.username ?? '—'} (${stats.mostCompletedTodos?.completedTodos ?? 0})`}
          subtitle={stats.mostCompletedTodos?.name}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-white p-4 rounded shadow">
          <h3 className="font-semibold mb-2">Fewest completed todos</h3>
          <div>
            <div className="text-lg font-bold">
              {stats.fewestCompletedTodos?.username ?? '—'} ({stats.fewestCompletedTodos?.completedTodos ?? 0})
            </div>
            <div className="text-sm text-gray-600">{stats.fewestCompletedTodos?.name}</div>
          </div>
        </div>

        <div className="bg-white p-4 rounded shadow">
          <h3 className="font-semibold mb-2">Raw data (toggle)</h3>
          <details className="text-sm text-gray-700">
            <summary className="cursor-pointer">Show raw arrays (users/posts/todos)</summary>
            <pre className="mt-2 text-xs max-h-64 overflow-auto p-2 bg-gray-100 rounded">
{JSON.stringify({ users: users.slice(0,10), posts: posts.slice(0,10), todos: todos.slice(0,10) }, null, 2)}
            </pre>
          </details>
        </div>
      </div>
    </div>
  )
}
