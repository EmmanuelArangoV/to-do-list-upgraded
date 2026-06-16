import mongoose from 'mongoose'

const CommentSchema = new mongoose.Schema(
  {
    todoId: { type: mongoose.Schema.Types.ObjectId, ref: 'Task', required: true },
    content: { type: String, required: true },
  },
  { timestamps: true }
)

const Comment = mongoose.models.Comment || mongoose.model('Comment', CommentSchema)
export default Comment
