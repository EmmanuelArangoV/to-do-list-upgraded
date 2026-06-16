import { NextResponse } from 'next/server'
import { connectToDatabase } from '../../../../lib/mongoose'
import Comment from '../../../../models/Comment'

type Params = { params: Promise<{ todoId: string }> | { todoId: string } }

export async function GET(_req: Request, { params }: Params) {
  try {
    await connectToDatabase()
    const { todoId } = (await params) as { todoId: string }

    const comments = await Comment.find({ todoId }).sort({ createdAt: 1 }).lean()
    const mapped = comments.map((c: any) => ({
      id: String(c._id),
      todoId: String(c.todoId),
      content: c.content,
      createdAt: c.createdAt.toISOString(),
    }))

    return NextResponse.json(mapped)
  } catch (err) {
    return new NextResponse(String(err), { status: 500 })
  }
}
