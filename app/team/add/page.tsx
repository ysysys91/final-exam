import AddTeamForm from '@/components/AddTeamForm'
import { auth } from '@/auth'
import { redirect } from 'next/navigation'

export default async function AddTeamPage() {
  const session = await auth()

  if (!session) redirect('/login')

  return (
    <main className="min-h-screen bg-gray-100 flex flex-col items-center p-10">
      <h1 className="text-3xl font-bold mb-6">팀원 추가</h1>

      <div className="w-full max-w-xl bg-white p-6 rounded-xl shadow">
        <AddTeamForm />
      </div>
    </main>
  )
}
