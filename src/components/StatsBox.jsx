// src/components/StatsBox.jsx
import React from 'react'

export default function StatsBox({ title, value, subtitle }) {
  return (
    <div className="bg-white p-4 rounded shadow flex flex-col">
      <div className="text-sm text-gray-500">{title}</div>
      <div className="mt-2 text-2xl font-bold">{value}</div>
      {subtitle && <div className="mt-1 text-sm text-gray-600">{subtitle}</div>}
    </div>
  )
}
