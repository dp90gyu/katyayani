import React, { createContext, useContext, useState, useEffect } from 'react'

const API = import.meta?.env?.VITE_API_BASE || 'http://localhost:3002/api'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem('token'))
  const [user, setUser] = useState(() => {
    try {
      const u = localStorage.getItem('user')
      return u ? JSON.parse(u) : null
    } catch (e) { return null }
  })

  useEffect(() => {
    if (token) localStorage.setItem('token', token)
    else localStorage.removeItem('token')
  }, [token])

  useEffect(() => {
    if (user) localStorage.setItem('user', JSON.stringify(user))
    else localStorage.removeItem('user')
  }, [user])

  const login = async ({ email, password }) => {
    const res = await fetch(`${API}/auth/login`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, password }) })
    if (!res.ok) throw new Error('Login failed')
    const data = await res.json()
    setToken(data.token)
    setUser(data.user)
    return data
  }

  const register = async ({ email, password, name }) => {
    const res = await fetch(`${API}/auth/register`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, password, name }) })
    if (!res.ok) throw new Error('Register failed')
    const data = await res.json()
    setToken(data.token)
    setUser(data.user)
    return data
  }

  const logout = () => { setToken(null); setUser(null) }

  const authFetch = (path, opts = {}) => {
    const headers = { 'Content-Type': 'application/json', ...(opts.headers || {}) }
    if (token) headers['Authorization'] = `Bearer ${token}`
    return fetch(`${API}${path}`, { ...opts, headers })
  }

  return <AuthContext.Provider value={{ user, token, login, register, logout, authFetch }}>{children}</AuthContext.Provider>
}

export const useAuth = () => useContext(AuthContext)
