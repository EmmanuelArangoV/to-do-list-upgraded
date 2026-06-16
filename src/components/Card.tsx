'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { PlayIcon, StopIcon, TrashIcon } from './icons'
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

  return (
    <article className={`card card--${status}`}>
      <div className="card__header">
        <div>
          {isEditing ? (
            <input
              className="card__title-input"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
            />
          ) : (
            <h3 className="card__title">{title}</h3>
          )}
          <div className="card__badges">
            <span className={`status status--${status}`}>{statusLabels[status]}</span>
            {commentCount > 0 && (
              <span className="comment-badge">{t.task.comments(commentCount)}</span>
            )}
          </div>
        </div>
        <div className="card__time">{time}</div>
      </div>

      <div className="card__actions">
        {status === 'pending' && (
          <button className="button" type="button" onClick={onStart}>
            <PlayIcon className="icon" />
            {t.task.start}
          </button>
        )}
        {status === 'inprogress' && (
          <button className="button" type="button" onClick={onFinish}>
            <StopIcon className="icon" />
            {t.task.finish}
          </button>
        )}

        {isEditing ? (
          <>
            <button className="button" type="button" onClick={saveEdit}>
              {t.task.save}
            </button>
            <button className="button button--ghost" type="button" onClick={() => setIsEditing(false)}>
              {t.task.cancel}
            </button>
          </>
        ) : (
          <>
            <button
              className="button button--ghost"
              type="button"
              onClick={startEdit}
              disabled={status === 'inprogress'}
              title={status === 'inprogress' ? t.task.noEditInProgress : undefined}
            >
              {t.task.edit}
            </button>
            <button className="button button--ghost" type="button" onClick={onDelete}>
              <TrashIcon className="icon" />
              {t.task.delete}
            </button>
            <button
              className="button button--ghost"
              type="button"
              onClick={() => router.push(`/todolist/${id}`)}
            >
              {t.task.viewDetail}
            </button>
          </>
        )}
      </div>
    </article>
  )
}

export default Card
