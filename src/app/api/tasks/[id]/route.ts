import { NextResponse } from 'next/server'
import { connectToDatabase } from '../../../../lib/mongoose'
import Task from '../../../../models/Task'

type Params = { params: Promise<{ id: string }> | { id: string } }

function mapTask(t: Record<string, unknown>) {
  return {
    id: String(t['_id']),
    title: String(t['title']),
    status: String(t['status']),
    timeMs: Number(t['timeMs']),
    startedAt: (t['startedAt'] as number | null) ?? null,
    finishedAt: (t['finishedAt'] as number | null) ?? null,
    details: String(t['details'] ?? ''),
    commentCount: 0,
  }
}

export async function GET(_req: Request, { params }: Params) {
  try {
    await connectToDatabase()
    const { id } = (await params) as { id: string }
    const task = await Task.findById(id).lean()
    if (!task) return new NextResponse('Not found', { status: 404 })
    return NextResponse.json(mapTask(task as Record<string, unknown>))
  } catch (err) {
    return new NextResponse(String(err), { status: 500 })
  }
}

export async function PATCH(req: Request, { params }: Params) {
  try {
    await connectToDatabase()
    const { id } = (await params) as { id: string }
    const body = await req.json()

    if (body.status === 'inprogress') {
      const other = await Task.findOne({ status: 'inprogress' })
      if (other && String(other._id) !== id) {
        return new NextResponse('Another task is already in progress', { status: 400 })
      }
    }

    const updated = await Task.findByIdAndUpdate(
      id,
      { $set: body },
      { new: true, runValidators: true },
    ).lean()

    if (!updated) return new NextResponse('Not found', { status: 404 })
    return NextResponse.json(mapTask(updated as Record<string, unknown>))
  } catch (err) {
    return new NextResponse(String(err), { status: 500 })
  }
}

export async function DELETE(_req: Request, { params }: Params) {
  try {
    await connectToDatabase()
    const { id } = (await params) as { id: string }
    await Task.findByIdAndDelete(id)
    return new NextResponse(null, { status: 204 })
  } catch (err) {
    return new NextResponse(String(err), { status: 500 })
  }
}
