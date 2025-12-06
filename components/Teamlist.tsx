'use client'

import { useEffect, useState } from 'react'

export default function TeamList({ canEdit }: { canEdit: boolean }) {
  const [team, setTeam] = useState([])

  useEffect(() => {
    async function loadTeam() {
      const res = await fetch('/api/team')
      const data = await res.json()
      setTeam(data)
    }
    loadTeam()
  }, [])

  async function deleteMember(id: string) {
    await fetch(`/api/team/${id}`, { method: 'DELETE' })
    setTeam((prev) => prev.filter((m: any) => m._id !== id))
  }

  return (
    <div>
      {team.map((member: any) => (
        <div
          key={member._id}
          className="border p-4 rounded-lg mb-4 bg-gray-50 flex justify-between"
        >
          <div>
            <h3 className="text-xl font-bold">{member.name}</h3>
            <p className="text-gray-700">{member.role}</p>

            {member.github && member.github.trim() !== '' && (
              <a
                href={
                  member.github.startsWith('http')
                    ? member.github
                    : `https://${member.github}`
                }
                className="text-blue-600 underline text-sm"
                target="_blank"
                rel="noopener noreferrer"
              >
                {member.github}
              </a>
            )}
          </div>

          {canEdit && (
            <button
              onClick={() => deleteMember(member._id)}
              className="text-red-600 font-bold"
            >
              삭제
            </button>
          )}
        </div>
      ))}
    </div>
  )
}
