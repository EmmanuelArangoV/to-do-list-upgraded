'use client'
import { useLang } from '../context/LangContext'

const EmptyState = () => {
  const { t } = useLang()

  return (
    <div className="empty-state">
      <h2>{t.empty.title}</h2>
      <p>{t.empty.description}</p>
    </div>
  )
}

export default EmptyState
