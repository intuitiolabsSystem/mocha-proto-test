'use client'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

export default function SignupPage() {
  const router = useRouter()
  return (
    <div className="min-h-screen bg-mocha-bg flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <div className="w-12 h-12 bg-mocha-textPrimary rounded-xl flex items-center justify-center mx-auto mb-4">
            <span className="text-mocha-bg font-heading font-bold text-xl">M</span>
          </div>
          <h1 className="font-heading text-3xl font-semibold mb-2">Apply to the House</h1>
          <p className="text-mocha-textSecondary text-sm">A community for Black STEM professionals. Started in Atlanta.</p>
        </div>
        <div className="space-y-4">
          <input className="input-field" placeholder="Your name" />
          <input className="input-field" type="email" placeholder="Your email" />
          <input className="input-field" type="password" placeholder="Create a password" />
          <button
            className="btn-primary w-full"
            onClick={() => router.push('/onboarding')}
          >
            Apply to the House
          </button>
        </div>
        <p className="text-center text-sm text-mocha-textMuted mt-6">
          Already a member?{' '}
          <Link href="/login" className="text-mocha-accent hover:text-mocha-accentHover">Enter the House</Link>
        </p>
      </div>
    </div>
  )
}
