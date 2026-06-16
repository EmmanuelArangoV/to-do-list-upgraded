import Card from './Card'
import type { Task } from '../types'

interface TaskListProps {
  tasks: Task[]
  getTimeLabel: (task: Task) => string
  onStart: (id: string) => void
  onFinish: (id: string) => void
  onDelete: (id: string) => void
  onEdit: (id: string, newTitle: string) => void
}

const TaskList = ({ tasks, getTimeLabel, onStart, onFinish, onDelete, onEdit }: TaskListProps) => {
  const done = tasks.filter((t) => t.status === 'done').length
  const total = tasks.length
  const pct = total > 0 ? Math.round((done / total) * 100) : 0

  return (
    <div className="task-panel">
      <div className="task-panel__header">
        <span className="task-panel__label">Today Tasks</span>
        <span className="task-panel__count">{done}/{total}</span>
      </div>

      <section className="task-list">
        {tasks.map((task) => (
          <Card
            key={task.id}
            id={task.id}
            title={task.title}
            status={task.status}
            time={getTimeLabel(task)}
            details={task.details}
            commentCount={task.commentCount ?? 0}
            onStart={() => onStart(task.id)}
            onFinish={() => onFinish(task.id)}
            onDelete={() => onDelete(task.id)}
            onEdit={(newTitle) => onEdit(task.id, newTitle)}
          />
        ))}
      </section>

      <div className="task-panel__footer">
        <div
          className="progress-bar"
          style={{
            background: `linear-gradient(to right, var(--accent) ${pct}%, var(--border) ${pct}%)`
          }}
          role="progressbar"
          aria-valuenow={pct}
          aria-valuemin={0}
          aria-valuemax={100}
        />
        <span className="progress-label">{pct}%</span>
      </div>
    </div>
  )
}

export default TaskList
