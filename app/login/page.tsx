import Link from 'next/link'

export default function LoginPage() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gray-50">
      <h1 className="text-3xl font-bold mb-4">로그인이 필요합니다</h1>
      <p className="text-gray-600 mb-6">계속하려면 로그인해주세요.</p>

      <div className="flex flex-col gap-4">
        <Link
          href="/login/select"
          className="bg-blue-600 text-white px-6 py-2 rounded text-center"
        >
          LOGIN
        </Link>
      </div>
    </main>
  )
}
