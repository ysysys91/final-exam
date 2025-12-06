import { NextResponse } from 'next/server'
import Team from '@/models/Team'
import connectDB from '@/lib/mongodb'

export async function GET() {
  await connectDB()
  const team = await Team.find().lean()
  return NextResponse.json(team)
}

export async function POST(req: Request) {
  await connectDB()
  const data = await req.json()
  const member = await Team.create(data)
  return NextResponse.json(member)
}
