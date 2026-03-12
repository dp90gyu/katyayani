import React, { useState } from 'react'
import { useAuth } from '../contexts/AuthContext'

export default function AddTask() {
  const { authFetch } = useAuth()
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [msg, setMsg] = useState('')
  const [loading, setLoading] = useState(false)

  async function submit(e) {
    e.preventDefault()
    setMsg('')
    if (!title.trim()) return setMsg('Title is required')
    setLoading(true)
    try {
      const res = await authFetch('/tasks', { method: 'POST', body: JSON.stringify({ title: title.trim(), description }) })
      if (!res.ok) throw new Error('Failed')
      setTitle('')
      setDescription('')
      setMsg('Task added')
      window.dispatchEvent(new Event('tasks:reload'))
    } catch (err) {
      setMsg('Failed to add task')
    } finally { setLoading(false) }
  }

  return (
    <div className="card" style={{ marginTop: 12 }}>
      <form onSubmit={submit}>
        <input placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} />
        <input placeholder="Description (optional)" value={description} onChange={e => setDescription(e.target.value)} />
        <button type="submit" disabled={loading}>{loading ? 'Adding...' : 'Add Task'}</button>
      </form>
      {msg && <div className={msg.includes('Failed') ? 'error' : 'success'} style={{ marginTop: 8 }}>{msg}</div>}
    </div>
  )
}
