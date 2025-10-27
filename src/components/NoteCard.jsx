import React from 'react'

export default function NoteCard({ note, onDelete, onChangePriority }) {
  return (
    <div className="bg-white p-3 rounded shadow-sm border">
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1">
              <p className="text-sm wrap-break-word">{note.text}</p>
          <div className="mt-2 text-xs text-gray-500">
            <span>Created: {new Date(note.createdAt).toLocaleString()}</span>
          </div>
        </div>

        <div className="flex flex-col items-end gap-2">
          <select
            value={note.priority}
            onChange={(e) => onChangePriority(note.id, e.target.value)}
            className="text-sm border rounded p-1"
          >
            <option value="important">Important</option>
            <option value="normal">Normal</option>
            <option value="delayed">Delayed</option>
          </select>

          <button
            onClick={() => onDelete(note.id)}
            className="text-xs text-red-600 hover:underline"
            aria-label="Delete note"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  )
}
