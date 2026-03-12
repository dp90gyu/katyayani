import React, { useEffect, useState } from 'react'
import { useAuth } from '../contexts/AuthContext'

export default function TaskList() {
  const { authFetch } = useAuth()
  const [tasks, setTasks] = useState([])
  const [filter, setFilter] = useState('all')
  const [loading, setLoading] = useState(false)

  useEffect(() => { load() }, [filter])

  useEffect(() => {
    function handler() { load() }
    window.addEventListener('tasks:reload', handler)
    return () => window.removeEventListener('tasks:reload', handler)
  }, [])

  async function load() {
    setLoading(true)
    try {
      const res = await authFetch(`/tasks?status=${filter}`)
      if (!res.ok) return
      const data = await res.json()
      setTasks(data)
    } finally { setLoading(false) }
  }

  async function toggle(t) {
    const newStatus = t.status === 'pending' ? 'completed' : 'pending'
    const res = await authFetch(`/tasks/${t._id}`, { method: 'PATCH', body: JSON.stringify({ status: newStatus }) })
    if (!res.ok) return
    await load()
  }

  return (
    <div style={{ marginTop: 20 }} className="card">
      <div className="filters" style={{ marginBottom: 8 }}>
        <button onClick={() => setFilter('all')} className={filter==='all'?'' : 'secondary'}>All</button>
        <button onClick={() => setFilter('pending')} className={filter==='pending'?'' : 'secondary'}>Pending</button>
        <button onClick={() => setFilter('completed')} className={filter==='completed'?'' : 'secondary'}>Completed</button>
      </div>

      {loading && <div className="small">Loading tasks...</div>}
      {!loading && tasks.length === 0 && <div className="small">No tasks found for this filter.</div>}

      <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
        {tasks.map(t => (
          <li key={t._id} className="task-item" style={{ borderBottom: '1px solid #eee' }}>
            <div>
              <strong>{t.title}</strong>
              {t.description && <div className="small">{t.description}</div>}
              <div className="small">Created: {t.createdAt ? new Date(t.createdAt).toLocaleString() : ''}</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div className={t.status==='completed' ? 'status-completed' : 'status-pending'} style={{ marginBottom: 8 }}>{t.status === 'completed' ? '✅ Completed' : '⏳ Pending'}</div>
              <button onClick={() => toggle(t)} className="secondary">{t.status === 'pending' ? 'Mark Completed' : 'Mark Pending'}</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
