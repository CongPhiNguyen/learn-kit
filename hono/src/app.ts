import { Hono } from 'hono'
import { cors } from 'hono/cors'
import { Low } from 'lowdb'
import { JSONFile } from 'lowdb/node'

type User = {
  id: number;
  name: string;
  email: string;
}

type Data = {
  users: User[];
  idCounter: number;
}

const app = new Hono()
app.use('*', cors({ origin: '*', allowMethods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'] }))

// Lowdb setup
const adapter = new JSONFile<Data>('db.json')
const db = new Low<Data>(adapter, { users: [], idCounter: 1 })
await db.read()
db.data ||= { users: [], idCounter: 1 }
await db.write()

// Create user
app.post('/users', async (c) => {
  const body = await c.req.json()
  if (!body.name || !body.email) {
    return c.text('Missing name or email', 400)
  }
  const user: User = { id: db.data!.idCounter++, name: body.name, email: body.email }
  db.data!.users.push(user)
  await db.write()
  return c.json(user, 201)
})

// Read all users
app.get('/users', (c) => {
  return c.json(db.data!.users)
})

// Read single user
app.get('/users/:id', (c) => {
  const id = Number(c.req.param('id'))
  const user = db.data!.users.find(u => u.id === id)
  if (!user) return c.text('User not found', 404)
  return c.json(user)
})

// Update user
app.put('/users/:id', async (c) => {
  const id = Number(c.req.param('id'))
  const body = await c.req.json()
  let user = db.data!.users.find(u => u.id === id)
  if (!user) return c.text('User not found', 404)
  user = { ...user, ...body }
  db.data!.users = db.data!.users.map(u => u.id === id ? user as User : u)
  await db.write()
  return c.json(user)
})

// Delete user
app.delete('/users/:id', async (c) => {
  const id = Number(c.req.param('id'))
  const user = db.data!.users.find(u => u.id === id)
  if (!user) return c.text('User not found', 404)
  db.data!.users = db.data!.users.filter(u => u.id !== id)
  await db.write()
  return c.text('User deleted')
})

export default app
