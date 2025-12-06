import { NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb'
import Team from '@/models/Team'

export async function DELETE(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  // Next.js 14에서는 params가 Promise이므로 await 필요
  const { id } = await context.params

  console.log('🔥 DELETE 호출됨. id =', id)

  await connectDB()

  try {
    const deleted = await Team.findByIdAndDelete(id)
    console.log('🗑 삭제 결과:', deleted)

    return NextResponse.json({ success: true })
  } catch (error) {
    console.log('❌ 삭제 오류:', error)
    return NextResponse.json({ success: false }, { status: 500 })
  }
}
