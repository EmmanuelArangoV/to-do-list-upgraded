import type { Comment } from '../types'

const API_BASE = '/api/comments'

export const getComments = async (todoId: string): Promise<Comment[]> => {
  const res = await fetch(`${API_BASE}/${todoId}`)
  if (!res.ok) return []
  return (await res.json()) as Comment[]
}

export const addComment = async (todoId: string, content: string): Promise<Comment | null> => {
  const res = await fetch(API_BASE, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ todoId, content }),
  })
  if (!res.ok) return null
  return (await res.json()) as Comment
}
