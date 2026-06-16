import mongoose from 'mongoose'

const TaskSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    status: { type: String, enum: ['pending', 'inprogress', 'done'], default: 'pending' },
    timeMs: { type: Number, default: 0 },
    startedAt: { type: Number, default: null },
    finishedAt: { type: Number, default: null },
    details: { type: String, default: '' },
  },
  { timestamps: true }
)

const Task = mongoose.models.Task || mongoose.model('Task', TaskSchema)
export default Task
