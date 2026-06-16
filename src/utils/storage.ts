import type { Task } from '../types'

const API_BASE = '/api/tasks'

export const loadTasks = async (): Promise<Task[]> => {
  const res = await fetch(API_BASE)
  if (!res.ok) return []
  return (await res.json()) as Task[]
}

export const getTask = async (id: string): Promise<Task | null> => {
  const res = await fetch(`${API_BASE}/${id}`)
  if (!res.ok) return null
  return (await res.json()) as Task
}

export const createTask = async (title: string): Promise<Task | null> => {
  const res = await fetch(API_BASE, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title }),
  })
  if (!res.ok) return null
  return (await res.json()) as Task
}

export const updateTask = async (id: string, payload: Partial<Task>): Promise<Task> => {
  const res = await fetch(`${API_BASE}/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
  if (!res.ok) throw new Error('Failed to update task')
  return (await res.json()) as Task
}

export const deleteTask = async (id: string): Promise<boolean> => {
  const res = await fetch(`${API_BASE}/${id}`, { method: 'DELETE' })
  if (!res.ok) throw new Error('Failed to delete task')
  return true
}
