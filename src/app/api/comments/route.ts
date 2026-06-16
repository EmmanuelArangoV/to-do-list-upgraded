import { NextResponse } from 'next/server'
import { connectToDatabase } from '../../../lib/mongoose'
import Comment from '../../../models/Comment'

export async function POST(req: Request) {
  try {
    await connectToDatabase()
    const { todoId, content } = await req.json()

    if (!todoId || !content || typeof content !== 'string' || !content.trim()) {
      return new NextResponse('Invalid data', { status: 400 })
    }

    const created = await Comment.create({ todoId, content: content.trim() })
    return NextResponse.json({
      id: String(created._id),
      todoId: String(created.todoId),
      content: created.content,
      createdAt: created.createdAt.toISOString(),
    })
  } catch (err) {
    return new NextResponse(String(err), { status: 500 })
  }
}
