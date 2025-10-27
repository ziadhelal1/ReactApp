import React, { createContext, useContext, useEffect, useState } from 'react'
import { v4 as uuidv4 } from 'uuid'

const NotesContext = createContext(null)
const STORAGE_KEY = 'app_notes_v1'

export function NotesProvider({ children }) {
  const [notes, setNotes] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      return raw ? JSON.parse(raw) : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(notes))
    } catch {}
  }, [notes])

  function addNote({ text, priority }) {
    if (!text || !text.trim()) return
    const n = {
      id: uuidv4(),
      text: text.trim(),
      priority: priority || 'normal', // 'important' | 'normal' | 'delayed'
      createdAt: Date.now(),
    }
    setNotes((s) => [n, ...s])
  }

  function deleteNote(id) {
    setNotes((s) => s.filter((n) => n.id !== id))
  }

  function changeNotePriority(id, newPriority) {
    setNotes((s) => s.map((n) => (n.id === id ? { ...n, priority: newPriority } : n)))
  }

  function clearAll() {
    setNotes([])
  }

  return (
    <NotesContext.Provider value={{ notes, addNote, deleteNote, changeNotePriority, clearAll }}>
      {children}
    </NotesContext.Provider>
  )
}

export function useNotes() {
  return useContext(NotesContext)
}
