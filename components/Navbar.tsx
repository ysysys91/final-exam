import { auth } from '@/auth'
import Link from 'next/link'

export default async function Navbar() {
  const session = await auth()

  return (
    <nav className="flex justify-between p-4 bg-black text-white">
      <h1 className="font-bold">Portfolio</h1>

      <div>
        {session ? (
          <div className="flex items-center gap-4">
            <span>{session.user?.name}</span>
            <Link href="/sign-in" className="underline">
              Sign out
            </Link>
          </div>
        ) : (
          <Link href="/sign-in" className="underline">
            Sign in / Sign up
          </Link>
        )}
      </div>
    </nav>
  )
}
