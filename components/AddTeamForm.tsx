'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function AddTeamForm() {
  const [name, setName] = useState('')
  const [role, setRole] = useState('')
  const [github, setGithub] = useState('')

  const router = useRouter()

  async function handleSubmit(e: any) {
    e.preventDefault()

    await fetch('/api/team', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ name, role, github }),
    })

    alert('팀원이 추가되었습니다!')
    router.push('/')
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="border p-4 rounded-lg bg-white mb-6"
    >
      <h3 className="text-xl font-bold mb-2">팀원 추가</h3>

      <input
        className="border p-2 w-full mb-2 rounded"
        placeholder="이름"
        value={name} // 🔥 value 추가
        onChange={(e) => setName(e.target.value)}
      />

      <input
        className="border p-2 w-full mb-2 rounded"
        placeholder="역할"
        value={role}
        onChange={(e) => setRole(e.target.value)}
      />

      <input
        className="border p-2 w-full mb-4 rounded"
        placeholder="GitHub 주소 (선택)"
        value={github}
        onChange={(e) => setGithub(e.target.value)}
      />

      <button className="bg-blue-600 text-white px-4 py-2 rounded">
        추가하기
      </button>
    </form>
  )
}
