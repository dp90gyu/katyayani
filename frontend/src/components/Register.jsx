import React, { useState } from 'react'
import { useAuth } from '../contexts/AuthContext'

export default function Register({ onSwitch }) {
  const { register } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [err, setErr] = useState('')
  const [loading, setLoading] = useState(false)

  function validEmail(e) { return /\S+@\S+\.\S+/.test(e) }

  async function submit(e) {
    e.preventDefault()
    setErr('')
    if (!validEmail(email)) return setErr('Enter a valid email')
    if (password.length < 6) return setErr('Password must be at least 6 chars')
    setLoading(true)
    try {
      await register({ email: email.trim(), password, name: name.trim() })
    } catch (e) { setErr('Register failed') }
    setLoading(false)
  }

  return (
    <div className="container card">
      <h3>Register</h3>
      <form onSubmit={submit}>
        <div>
          <input placeholder="name" value={name} onChange={e => setName(e.target.value)} />
        </div>
        <div>
          <input placeholder="email" value={email} onChange={e => setEmail(e.target.value)} />
        </div>
        <div>
          <input placeholder="password" type="password" value={password} onChange={e => setPassword(e.target.value)} />
        </div>
        <button type="submit" disabled={loading}>{loading ? 'Creating...' : 'Register'}</button>
      </form>
      {err && <div className="error" style={{ marginTop: 8 }}>{err}</div>}
      <div style={{ marginTop: 10 }} className="small">Have an account? <button className="secondary" onClick={onSwitch}>Login</button></div>
    </div>
  )
}
