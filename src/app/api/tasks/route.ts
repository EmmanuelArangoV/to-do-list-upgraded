import { NextResponse } from 'next/server'
import { connectToDatabase } from '../../../lib/mongoose'
import Task from '../../../models/Task'

export async function GET() {
  await connectToDatabase()

  const tasks = await Task.aggregate([
    { $sort: { createdAt: -1 } },
    {
      $lookup: {
        from: 'comments',
        localField: '_id',
        foreignField: 'todoId',
        as: 'comments',
      },
    },
    {
      $addFields: { commentCount: { $size: '$comments' } },
    },
    {
      $project: { comments: 0 },
    },
  ])

  const mapped = tasks.map((t: any) => ({
    id: String(t._id),
    title: t.title,
    status: t.status,
    timeMs: t.timeMs,
    startedAt: t.startedAt ?? null,
    finishedAt: t.finishedAt ?? null,
    details: t.details ?? '',
    commentCount: t.commentCount ?? 0,
  }))

  return NextResponse.json(mapped)
}

export async function POST(req: Request) {
  try {
    await connectToDatabase()
    const { title } = await req.json()
    if (!title || typeof title !== 'string') {
      return new NextResponse('Invalid title', { status: 400 })
    }

    const created = await Task.create({ title: title.trim() })
    return NextResponse.json({
      id: String(created._id),
      title: created.title,
      status: created.status,
      timeMs: created.timeMs,
      startedAt: created.startedAt ?? null,
      finishedAt: created.finishedAt ?? null,
      details: created.details ?? '',
      commentCount: 0,
    })
  } catch (err) {
    return new NextResponse(String(err), { status: 500 })
  }
}
