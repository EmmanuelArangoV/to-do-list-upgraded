'use client'
import { useLang } from '../context/LangContext'

const EmptyState = () => {
  const { t } = useLang()

  return (
    <div className="task-panel">
      <div className="task-panel__header">
        <span className="task-panel__label">Today Tasks</span>
        <span className="task-panel__count">0/0</span>
      </div>
      <div className="empty-state">
        <svg className="empty-state__icon" viewBox="0 0 64 64" fill="none" aria-hidden="true">
          <circle cx="32" cy="32" r="28" stroke="currentColor" strokeWidth="2" strokeDasharray="6 4" />
          <path d="M22 32h20M32 22v20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
        <p className="empty-state__title">{t.empty.title}</p>
        <p className="empty-state__desc">{t.empty.description}</p>
      </div>
      <div className="task-panel__footer">
        <div
          className="progress-bar"
          style={{
            background: `linear-gradient(to right, var(--accent) 0%, var(--border) 0%)`
          }}
          role="progressbar"
          aria-valuenow={0}
          aria-valuemin={0}
          aria-valuemax={100}
        />
        <span className="progress-label">0%</span>
      </div>
    </div>
  )
}

export default EmptyState
