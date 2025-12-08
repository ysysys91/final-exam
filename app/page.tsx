import Image from 'next/image'
import { auth } from '@/auth'
import { redirect } from 'next/navigation'
import TeamList from '@/components/Teamlist'

export default async function Home() {
  const session = await auth()

  if (!session) {
    redirect('/login')
  }

  return (
    <main className="bg-gray-100 min-h-screen">
      <header className="bg-white shadow sticky top-0 z-10">
        <div className="max-w-4xl mx-auto flex justify-between items-center p-4">
          <h1 className="text-2xl font-bold text-gray-800">포트폴리오</h1>

          <div className="flex items-center gap-4">
            <span className="text-gray-700 font-semibold">
              {session.user?.name}
            </span>

            <form
              action={async () => {
                'use server'
                const { signOut } = await import('@/auth')
                await signOut({ redirectTo: '/login' })
              }}
            >
              <button className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded transition">
                로그아웃
              </button>
            </form>
          </div>
        </div>
      </header>

      <section className="max-w-4xl mx-auto bg-white p-10 mt-10 rounded-xl shadow">
        <h2 className="text-3xl font-bold mb-4 flex items-center gap-2">
          About Me
        </h2>

        <p className="text-gray-700 leading-relaxed text-lg">이름:최윤성</p>
        <p className="text-gray-700 leading-relaxed text-lg">학번:92217324</p>
        <p className="text-gray-700 leading-relaxed text-lg">
          학과:정보보호학과
        </p>
      </section>

      <section className="max-w-4xl mx-auto bg-white p-10 mt-10 rounded-xl shadow relative">
        <h2 className="text-3xl font-bold mb-6 flex items-center gap-2">
          팀원 소개
        </h2>

        <TeamList canEdit={!!session} />

        <a
          href="/team/add"
          className="absolute bottom-6 right-6 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-full shadow-md transition"
        >
          + 팀원 추가
        </a>
      </section>

      <section className="max-w-4xl mx-auto bg-white p-10 mt-10 rounded-xl shadow mb-10">
        <h2 className="text-3xl font-bold mb-6 flex items-center gap-2">
          주소
        </h2>

        <div className="space-y-3 text-lg">
          <p>
            <strong>Team Project :</strong>
            <a
              href="https://classreview00.vercel.app"
              rel="noopener noreferrer"
              className="text-blue-600 underline hover:text-blue-800"
            >
              https://classreview00.vercel.app
            </a>
          </p>

          <p>
            <strong>GitHub :</strong>
            <a
              href="https://github.com/ysysys91"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 underline hover:text-blue-800"
            >
              https://github.com/ysysys91
            </a>
          </p>
          <p>
            <strong>clerk-app :</strong>
            <a
              href="https://github.com/ysysys91/clerk-app"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 underline hover:text-blue-800"
            >
              https://github.com/ysysys91/clerk-app
            </a>
          </p>
          <p>
            <strong>crud :</strong>
            <a
              href="https://github.com/ysysys91/crud"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 underline hover:text-blue-800"
            >
              https://github.com/ysysys91/crud
            </a>
          </p>
          <p>
            <strong>crud-actions :</strong>
            <a
              href="https://github.com/ysysys91/crud-actions"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 underline hover:text-blue-800"
            >
              https://github.com/ysysys91/crud-actions
            </a>
          </p>
          <p>
            <strong>ably mall :</strong>
            <a
              href="https://github.com/ysysys91/ably-mall"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 underline hover:text-blue-800"
            >
              https://github.com/ysysys91/ably-mall
            </a>
          </p>
        </div>
      </section>
    </main>
  )
}
