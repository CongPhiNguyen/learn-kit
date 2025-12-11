import type { User } from './api.d'

const API_URL = 'http://localhost:3000'

export const api = {
  async createUser(body: { name: string; email: string }): Promise<User> {
    const res = await fetch(`${API_URL}/users`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    })
    if (!res.ok) throw new Error(await res.text())
    return res.json()
  },

  async getUsers(): Promise<User[]> {
    const res = await fetch(`${API_URL}/users`)
    if (!res.ok) throw new Error(await res.text())
    return res.json()
  },

  async getUser(id: number): Promise<User> {
    const res = await fetch(`${API_URL}/users/${id}`)
    if (!res.ok) throw new Error(await res.text())
    return res.json()
  },

  async updateUser(id: number, body: { name?: string; email?: string }): Promise<User> {
    const res = await fetch(`${API_URL}/users/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    })
    if (!res.ok) throw new Error(await res.text())
    return res.json()
  },

  async deleteUser(id: number): Promise<void> {
    const res = await fetch(`${API_URL}/users/${id}`, { method: 'DELETE' })
    if (!res.ok) throw new Error(await res.text())
  }
}

// Ví dụ sử dụng:
// api.createUser({ name: 'A', email: 'a@email.com' })
// api.getUsers()
// api.getUser(1)
// api.updateUser(1, { name: 'B' })
// api.deleteUser(1)
