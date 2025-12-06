'use client'

import { signIn } from 'next-auth/react'

export default function AuthButtons() {
  return (
    <div className="flex gap-4 mt-3">
      <button
        onClick={() => signIn('google')}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Sign In
      </button>

      <button
        onClick={() => signIn('google')}
        className="bg-green-600 text-white px-4 py-2 rounded"
      >
        Sign Up
      </button>
    </div>
  )
}
