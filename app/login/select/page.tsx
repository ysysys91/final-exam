'use client'

import { signIn } from 'next-auth/react'

export default function LoginSelectPage() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-white">
      <h1 className="text-2xl font-bold mb-6">로그인 방법 선택</h1>

      <button
        onClick={() => signIn('google', { callbackUrl: '/' })}
        className="bg-red-500 text-white px-5 py-2 rounded mb-3"
      >
        Sign in with Google
      </button>

      <button
        onClick={() => signIn('github', { callbackUrl: '/' })}
        className="bg-gray-900 text-white px-5 py-2 rounded"
      >
        Sign in with GitHub
      </button>
    </main>
  )
}
