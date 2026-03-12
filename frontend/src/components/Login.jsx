import React, { useState } from 'react'
import { useAuth } from '../contexts/AuthContext'

export default function Login({ onSwitch }) {
  const { login } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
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
      await login({ email: email.trim(), password })
    } catch (e) { setErr('Login failed') }
    setLoading(false)
  }

  return (
    <div className="container card">
      <h3>Login</h3>
      <form onSubmit={submit}>
        <div>
          <input placeholder="email" value={email} onChange={e => setEmail(e.target.value)} />
        </div>
        <div>
          <input placeholder="password" type="password" value={password} onChange={e => setPassword(e.target.value)} />
        </div>
        <button type="submit" disabled={loading}>{loading ? 'Signing in...' : 'Login'}</button>
      </form>
      {err && <div className="error" style={{ marginTop: 8 }}>{err}</div>}
      <div style={{ marginTop: 10 }} className="small">No account? <button className="secondary" onClick={onSwitch}>Register</button></div>
    </div>
  )
}
