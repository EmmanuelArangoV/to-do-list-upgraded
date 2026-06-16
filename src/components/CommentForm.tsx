'use client'
import { useState } from 'react'
import type { FormEvent } from 'react'
import { useLang } from '../context/LangContext'

interface CommentFormProps {
  onAdd: (content: string) => Promise<void>
}

const CommentForm = ({ onAdd }: CommentFormProps) => {
  const [content, setContent] = useState('')
  const [loading, setLoading] = useState(false)
  const { t } = useLang()

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!content.trim()) return
    setLoading(true)
    await onAdd(content.trim())
    setContent('')
    setLoading(false)
  }

  return (
    <form className="comment-form" onSubmit={handleSubmit}>
      <input
        type="text"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder={t.comments.placeholder}
        disabled={loading}
      />
      <button className="button button--primary" type="submit" disabled={loading || !content.trim()}>
        {t.comments.submit}
      </button>
    </form>
  )
}

export default CommentForm
