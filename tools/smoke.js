// Simple smoke test for the Task Portal APIs
// Usage: node tools/smoke.js

const API = process.env.API_BASE || 'http://localhost:3002/api'

async function req(path, opts={}){
  const res = await fetch(API+path, opts)
  const text = await res.text()
  let body = text
  try{ body = JSON.parse(text) }catch(e){}
  return { ok: res.ok, status: res.status, body }
}

async function main(){
  console.log('Starting smoke test against', API)

  const rnd = Math.floor(Math.random()*100000)
  const email = `smoke${rnd}@example.com`
  const password = 'password123'

  console.log('1) Registering user', email)
  let r = await req('/auth/register', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({ email, password, name: 'Smoke' }) })
  if (!r.ok){ console.error('Register failed', r.status, r.body); process.exit(2) }
  const token = r.body.token

  console.log('2) Creating a task')
  r = await req('/tasks', { method: 'POST', headers: { 'Content-Type':'application/json', 'Authorization': `Bearer ${token}` }, body: JSON.stringify({ title: 'Smoke task', description: 'Created by smoke test' }) })
  if (!r.ok){ console.error('Create task failed', r.status, r.body); process.exit(3) }
  const task = r.body

  console.log('3) Listing tasks (pending)')
  r = await req('/tasks?status=pending', { headers: { 'Authorization': `Bearer ${token}` } })
  if (!r.ok){ console.error('List failed', r.status, r.body); process.exit(4) }
  console.log('Tasks count:', Array.isArray(r.body) ? r.body.length : 0)

  console.log('4) Toggling task status to completed')
  r = await req(`/tasks/${task.id || task._id}`, { method: 'PATCH', headers: { 'Content-Type':'application/json', 'Authorization': `Bearer ${token}` }, body: JSON.stringify({ status: 'completed' }) })
  if (!r.ok){ console.error('Toggle failed', r.status, r.body); process.exit(5) }

  console.log('5) Listing tasks (completed)')
  r = await req('/tasks?status=completed', { headers: { 'Authorization': `Bearer ${token}` } })
  if (!r.ok){ console.error('List completed failed', r.status, r.body); process.exit(6) }
  console.log('Completed tasks count:', Array.isArray(r.body) ? r.body.length : 0)

  console.log('Smoke test completed successfully')
}

main().catch(e=>{ console.error(e); process.exit(99) })
