'use client'
import type { Comment } from '../types'
import { useLang } from '../context/LangContext'

interface CommentListProps {
  comments: Comment[]
}

const CommentList = ({ comments }: CommentListProps) => {
  const { t } = useLang()

  if (comments.length === 0) {
    return <p className="comments-empty">{t.comments.empty}</p>
  }

  return (
    <ul className="comment-list">
      {comments.map((c) => (
        <li key={c.id} className="comment-item">
          <p className="comment-content">{c.content}</p>
          <span className="comment-date">
            {new Date(c.createdAt).toLocaleString()}
          </span>
        </li>
      ))}
    </ul>
  )
}

export default CommentList
