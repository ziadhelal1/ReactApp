import React, { useState } from 'react'
import { useNotes } from '../context/NotesContext'
import NoteCard from '../components/NoteCard'

export default function Notes() {
  const { notes, addNote, deleteNote, changeNotePriority, clearAll } = useNotes()
  const [text, setText] = useState('')
  const [priority, setPriority] = useState('normal')

  function handleAdd(e) {
    e.preventDefault()
    addNote({ text, priority })
    setText('')
    setPriority('normal')
  }

  const grouped = {
    important: notes.filter((n) => n.priority === 'important'),
    normal: notes.filter((n) => n.priority === 'normal'),
    delayed: notes.filter((n) => n.priority === 'delayed'),
  }

  return (
    <div className="min-h-screen p-6 bg-gray-50">
      <div className="max-w-4xl mx-auto">
        <header className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold">Notes Manager</h2>
          <button
            onClick={() => clearAll()}
            className="text-sm text-red-600 border px-3 py-1 rounded"
            title="Clear all notes"
          >
            Clear all
          </button>
        </header>

        <form onSubmit={handleAdd} className="mb-6 bg-white p-4 rounded shadow">
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="flex-1 border rounded p-2"
              placeholder="Write a note..."
            />
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
              className="border rounded p-2"
            >
              <option value="important">Important</option>
              <option value="normal">Normal</option>
              <option value="delayed">Delayed</option>
            </select>
            <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">
              Add note
            </button>
          </div>
        </form>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <section>
            <h3 className="font-semibold mb-3">Important</h3>
            <div className="space-y-3">
              {grouped.important.length === 0 ? (
                <div className="text-sm text-gray-500">No important notes</div>
              ) : (
                grouped.important.map((n) => (
                  <NoteCard
                    key={n.id}
                    note={n}
                    onDelete={deleteNote}
                    onChangePriority={changeNotePriority}
                  />
                ))
              )}
            </div>
          </section>

          <section>
            <h3 className="font-semibold mb-3">Normal</h3>
            <div className="space-y-3">
              {grouped.normal.length === 0 ? (
                <div className="text-sm text-gray-500">No normal notes</div>
              ) : (
                grouped.normal.map((n) => (
                  <NoteCard
                    key={n.id}
                    note={n}
                    onDelete={deleteNote}
                    onChangePriority={changeNotePriority}
                  />
                ))
              )}
            </div>
          </section>

          <section>
            <h3 className="font-semibold mb-3">Delayed</h3>
            <div className="space-y-3">
              {grouped.delayed.length === 0 ? (
                <div className="text-sm text-gray-500">No delayed notes</div>
              ) : (
                grouped.delayed.map((n) => (
                  <NoteCard
                    key={n.id}
                    note={n}
                    onDelete={deleteNote}
                    onChangePriority={changeNotePriority}
                  />
                ))
              )}
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
