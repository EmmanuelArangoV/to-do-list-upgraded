export type TaskStatus = 'pending' | 'inprogress' | 'done'

export interface Task {
  id: string
  title: string
  status: TaskStatus
  timeMs: number
  startedAt: number | null
  finishedAt: number | null
  details: string
  commentCount?: number
}

export interface Comment {
  id: string
  todoId: string
  content: string
  createdAt: string
}
