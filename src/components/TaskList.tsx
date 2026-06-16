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

const TaskList = ({ tasks, getTimeLabel, onStart, onFinish, onDelete, onEdit }: TaskListProps) => (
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
)

export default TaskList
