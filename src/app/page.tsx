'use client'
import { useEffect, useMemo, useState } from 'react'
import Header from '../components/Header'
import TaskForm from '../components/TaskForm'
import TaskList from '../components/TaskList'
import EmptyState from '../components/EmptyState'
import { loadTasks, createTask, updateTask, deleteTask } from '../utils/storage'
import { formatDuration } from '../utils/time'
import { useLang } from '../context/LangContext'
import type { Task } from '../types'

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [now, setNow] = useState<number>(0)
  const [message, setMessage] = useState<string | null>(null)
  const [isMounted, setIsMounted] = useState(false)
  const { t } = useLang()

  useEffect(() => {
    let mounted = true
    ;(async () => {
      const serverTasks = await loadTasks()
      if (!mounted) return
      setTasks(serverTasks)
      setNow(Date.now())
      setIsMounted(true)
    })()
    return () => { mounted = false }
  }, [])

  const activeTaskId = useMemo(
    () => tasks.find((task) => task.status === 'inprogress')?.id ?? null,
    [tasks],
  )

  useEffect(() => {
    if (!activeTaskId) return
    const id = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(id)
  }, [activeTaskId])

  useEffect(() => {
    if (!message) return
    const id = window.setTimeout(() => setMessage(null), 3000)
    return () => window.clearTimeout(id)
  }, [message])

  const handleCreate = (title: string) => {
    const cleanTitle = title.trim()
    if (!cleanTitle) return
    ;(async () => {
      const created = await createTask(cleanTitle)
      if (!created) return
      setTasks((prev) => [created, ...prev])
    })()
  }

  const handleStart = (id: string) => {
    if (activeTaskId && activeTaskId !== id) {
      setMessage(t.messages.onlyOne)
      return
    }
    ;(async () => {
      try {
        const updated = await updateTask(id, { status: 'inprogress', startedAt: Date.now() })
        setTasks((prev) => prev.map((t) => (t.id === id ? { ...updated, commentCount: t.commentCount } : t)))
      } catch (err) {
        setMessage(String(err))
      }
    })()
  }

  const handleFinish = (id: string) => {
    const finishTime = Date.now()
    ;(async () => {
      const task = tasks.find((t) => t.id === id)
      if (!task) return
      const elapsed = task.startedAt ? finishTime - task.startedAt : 0
      try {
        const updated = await updateTask(id, {
          status: 'done',
          timeMs: task.timeMs + elapsed,
          startedAt: null,
          finishedAt: finishTime,
        })
        setTasks((prev) => prev.map((t) => (t.id === id ? { ...updated, commentCount: t.commentCount } : t)))
      } catch (err) {
        setMessage(String(err))
      }
    })()
  }

  const handleDelete = (id: string) => {
    ;(async () => {
      try {
        await deleteTask(id)
        setTasks((prev) => prev.filter((t) => t.id !== id))
      } catch (err) {
        setMessage(String(err))
      }
    })()
  }

  const handleEdit = (id: string, newTitle: string) => {
    const task = tasks.find((t) => t.id === id)
    if (!task) return
    if (task.status === 'inprogress') {
      setMessage(t.messages.noEditInProgress)
      return
    }
    ;(async () => {
      try {
        const updated = await updateTask(id, { title: newTitle })
        setTasks((prev) => prev.map((t) => (t.id === id ? { ...updated, commentCount: t.commentCount } : t)))
      } catch (err) {
        setMessage(String(err))
      }
    })()
  }

  const getTimeLabel = (task: Task) => {
    const elapsed =
      task.status === 'inprogress' && task.startedAt ? now - task.startedAt : 0
    return formatDuration(task.timeMs + elapsed)
  }

  if (!isMounted) return null

  return (
    <div className="app">
      <Header />
      <TaskForm onCreate={handleCreate} />
      {message && (
        <div className="message" role="status" aria-live="polite">
          {message}
        </div>
      )}
      {tasks.length ? (
        <TaskList
          tasks={tasks}
          getTimeLabel={getTimeLabel}
          onStart={handleStart}
          onFinish={handleFinish}
          onDelete={handleDelete}
          onEdit={handleEdit}
        />
      ) : (
        <EmptyState />
      )}
    </div>
  )
}
