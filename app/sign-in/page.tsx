import AuthButtons from '@/components/AuthButtons'

export default function SignInPage() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <h1 className="text-3xl font-bold mb-6">Sign In / Sign Up</h1>
      <AuthButtons />
    </main>
  )
}
