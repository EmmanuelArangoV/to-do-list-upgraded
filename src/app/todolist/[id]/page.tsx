'use client'
import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import { useRouter } from 'next/navigation'
import { getTask, updateTask } from '../../../utils/storage'
import { getComments, addComment } from '../../../services/comments'
import { formatDuration } from '../../../utils/time'
import { useLang } from '../../../context/LangContext'
import Header from '../../../components/Header'
import CommentForm from '../../../components/CommentForm'
import CommentList from '../../../components/CommentList'
import type { Task, Comment } from '../../../types'

export default function TodoDetailPage() {
  const { id } = useParams<{ id: string }>()
  const router = useRouter()
  const { t } = useLang()

  const [task, setTask] = useState<Task | null>(null)
  const [comments, setComments] = useState<Comment[]>([])
  const [loading, setLoading] = useState(true)
  const [details, setDetails] = useState('')
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    ;(async () => {
      const [taskData, commentsData] = await Promise.all([
        getTask(id),
        getComments(id),
      ])
      setTask(taskData)
      setDetails(taskData?.details ?? '')
      setComments(commentsData)
      setLoading(false)
    })()
  }, [id])

  const handleSaveDetails = async () => {
    if (!task) return
    const updated = await updateTask(id, { details })
    setTask(updated)
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  const handleAddComment = async (content: string) => {
    const created = await addComment(id, content)
    if (created) setComments((prev) => [...prev, created])
  }

  if (loading) {
    return (
      <div className="app">
        <Header />
        <p className="loading-text">...</p>
      </div>
    )
  }

  if (!task) {
    return (
      <div className="app">
        <Header />
        <div className="detail-card">
          <p>{t.detail.notFound}</p>
          <button className="button button--ghost" onClick={() => router.push('/')}>
            {t.detail.back}
          </button>
        </div>
      </div>
    )
  }

  const statusLabels: Record<string, string> = {
    pending: t.task.pending,
    inprogress: t.task.inprogress,
    done: t.task.done,
  }

  return (
    <div className="app">
      <Header />

      <div className="detail-card">
        <button className="button button--ghost detail-back" onClick={() => router.push('/')}>
          {t.detail.back}
        </button>

        <div className="detail-header">
          <h2 className="detail-title">{task.title}</h2>
          <div className="detail-meta">
            <span className={`status status--${task.status}`}>{statusLabels[task.status]}</span>
            <span className="detail-time">
              {t.detail.timeSpent}: <strong>{formatDuration(task.timeMs)}</strong>
            </span>
          </div>
          <div className="detail-dates">
            {task.startedAt && (
              <span className="detail-date">
                {t.detail.startedAt}: <strong>{new Date(task.startedAt).toLocaleString()}</strong>
              </span>
            )}
            {task.finishedAt && (
              <span className="detail-date">
                {t.detail.finishedAt}: <strong>{new Date(task.finishedAt).toLocaleString()}</strong>
              </span>
            )}
          </div>
        </div>

        <div className="detail-body">
          <label className="detail-label" htmlFor="task-details">
            {t.detail.detailsLabel}
          </label>
          <textarea
            id="task-details"
            className="detail-textarea"
            value={details}
            onChange={(e) => setDetails(e.target.value)}
            placeholder={t.detail.detailsPlaceholder}
            rows={4}
          />
          <div className="detail-footer">
            {saved && <span className="detail-saved">{t.detail.saved}</span>}
            <button className="button button--primary" onClick={handleSaveDetails}>
              {t.detail.save}
            </button>
          </div>
        </div>

        <div className="detail-comments">
          <h3 className="detail-section-title">{t.detail.commentsTitle}</h3>
          <CommentList comments={comments} />
          <CommentForm onAdd={handleAddComment} />
        </div>
      </div>
    </div>
  )
}
