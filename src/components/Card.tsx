'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import {
  PlayIcon, StopIcon, TrashIcon, EditIcon,
  ArrowRightIcon, CommentIcon,
  CheckCircleIcon, PendingCircleIcon, InProgressCircleIcon,
} from './icons'
import type { TaskStatus } from '../types'
import { useLang } from '../context/LangContext'

interface CardProps {
  id: string
  title: string
  status: TaskStatus
  time: string
  details: string
  commentCount: number
  onStart: () => void
  onFinish: () => void
  onDelete: () => void
  onEdit: (newTitle: string) => void
}

const StatusIcon = ({ status }: { status: TaskStatus }) => {
  if (status === 'done') return <CheckCircleIcon className="status-circle status-circle--done" />
  if (status === 'inprogress') return <InProgressCircleIcon className="status-circle status-circle--inprogress" />
  return <PendingCircleIcon className="status-circle status-circle--pending" />
}

const Card = ({ id, title, status, time, commentCount, onStart, onFinish, onDelete, onEdit }: CardProps) => {
  const [isEditing, setIsEditing] = useState(false)
  const [draft, setDraft] = useState(title)
  const { t } = useLang()
  const router = useRouter()

  const statusLabels: Record<TaskStatus, string> = {
    pending: t.task.pending,
    inprogress: t.task.inprogress,
    done: t.task.done,
  }

  const startEdit = () => {
    if (status === 'inprogress') return
    setDraft(title)
    setIsEditing(true)
  }

  const saveEdit = () => {
    const newTitle = draft.trim()
    if (!newTitle) return
    onEdit(newTitle)
    setIsEditing(false)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') saveEdit()
    if (e.key === 'Escape') setIsEditing(false)
  }

  return (
    <article className={`card card--${status}`}>
      <div className="card__row">
        <StatusIcon status={status} />

        <div className="card__content">
          {isEditing ? (
            <input
              className="card__title-input"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={handleKeyDown}
              autoFocus
            />
          ) : (
            <h3 className={`card__title${status === 'done' ? ' card__title--done' : ''}`}>
              {title}
            </h3>
          )}
          <div className="card__meta">
            <span className={`status-pill status-pill--${status}`}>{statusLabels[status]}</span>
            {commentCount > 0 && (
              <span className="card__comment-count">
                <CommentIcon className="meta-icon" />
                {commentCount}
              </span>
            )}
          </div>
        </div>

        <div className="card__time">{time}</div>
      </div>

      <div className="card__actions">
        {status === 'pending' && (
          <button className="btn btn--primary" type="button" onClick={onStart}>
            <PlayIcon className="btn-icon" />
            {t.task.start}
          </button>
        )}
        {status === 'inprogress' && (
          <button className="btn btn--danger" type="button" onClick={onFinish}>
            <StopIcon className="btn-icon" />
            {t.task.finish}
          </button>
        )}

        {isEditing ? (
          <>
            <button className="btn btn--ghost" type="button" onClick={saveEdit}>{t.task.save}</button>
            <button className="btn btn--ghost" type="button" onClick={() => setIsEditing(false)}>{t.task.cancel}</button>
          </>
        ) : (
          <>
            <button
              className="btn btn--ghost"
              type="button"
              onClick={startEdit}
              disabled={status === 'inprogress'}
              title={status === 'inprogress' ? t.task.noEditInProgress : undefined}
            >
              <EditIcon className="btn-icon" />
              {t.task.edit}
            </button>
            <button className="btn btn--ghost btn--icon-only" type="button" onClick={onDelete} title={t.task.delete}>
              <TrashIcon className="btn-icon" />
            </button>
            <button
              className="btn btn--ghost btn--detail"
              type="button"
              onClick={() => router.push(`/todolist/${id}`)}
            >
              {t.task.viewDetail}
              <ArrowRightIcon className="btn-icon" />
            </button>
          </>
        )}
      </div>
    </article>
  )
}

export default Card
