'use client'
import { useState } from 'react'
import type { FormEvent } from 'react'
import { useLang } from '../context/LangContext'

interface TaskFormProps {
  onCreate: (title: string) => void
}

const TaskForm = ({ onCreate }: TaskFormProps) => {
  const [title, setTitle] = useState('')
  const { t } = useLang()

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    onCreate(title)
    setTitle('')
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <label className="sr-only" htmlFor="task-title">
        {t.form.placeholder}
      </label>
      <input
        id="task-title"
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder={t.form.placeholder}
        autoComplete="off"
      />
      <button type="submit" className="button button--primary">
        {t.form.create}
      </button>
    </form>
  )
}

export default TaskForm
