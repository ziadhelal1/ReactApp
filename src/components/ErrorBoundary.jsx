import React from 'react'

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null, info: null }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  componentDidCatch(error, info) {
    // Store error info in state for display
    this.setState({ error, info })
    // Also log to console so developer can see stack
    console.error('ErrorBoundary caught an error:', error)
    if (info) console.error(info.componentStack)
  }

  render() {
    if (!this.state.hasError) {
      return this.props.children
    }

    const { error, info } = this.state

    return (
      <div className="min-h-screen flex items-start justify-center p-6 bg-red-50">
        <div className="max-w-3xl w-full bg-white border border-red-200 p-6 rounded shadow">
          <h1 className="text-xl font-bold text-red-700 mb-3">Application error</h1>
          <p className="text-sm text-gray-700 mb-3">
            The app encountered an error while rendering. The details are shown below — this is intended to help debugging.
          </p>

          <div className="mb-4">
            <div className="text-sm font-medium text-red-600">Error:</div>
            <pre className="text-xs p-3 bg-gray-100 rounded max-h-48 overflow-auto">
{String(error && (error.stack || error.message || error))}
            </pre>
          </div>

          {info && info.componentStack && (
            <div className="mb-4">
              <div className="text-sm font-medium text-red-600">Component stack:</div>
              <pre className="text-xs p-3 bg-gray-100 rounded max-h-48 overflow-auto">
{info.componentStack}
              </pre>
            </div>
          )}

          <div className="flex gap-2">
            <button
              onClick={() => window.location.reload()}
              className="px-3 py-1 bg-blue-600 text-white rounded"
            >
              Reload page
            </button>

            <button
              onClick={() => {
                // Clear localStorage & reload (useful if local state causes crash)
                try { localStorage.clear() } catch {}
                window.location.reload()
              }}
              className="px-3 py-1 bg-gray-200 rounded"
            >
              Clear localStorage & reload
            </button>
          </div>

          <div className="mt-4 text-xs text-gray-500">
            Also check the browser console (F12 → Console) and the Network tab for failed requests.
          </div>
        </div>
      </div>
    )
  }
}
