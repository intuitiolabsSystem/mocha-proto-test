'use client'
import { useState } from 'react'
import { signIn } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!email) { setError("We'll need your email to find your account"); return }
    if (!password) { setError("We'll need your password to let you in"); return }
    setLoading(true)
    setError('')
    const res = await signIn('credentials', { email, password, redirect: false })
    setLoading(false)
    if (res?.ok) {
      router.push('/home')
    } else {
      setError("Those credentials don't match what we have. Try alex@mocha.demo / mocha2024")
    }
  }

  return (
    <div className="min-h-screen bg-mocha-bg flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <div className="w-12 h-12 bg-mocha-textPrimary rounded-xl flex items-center justify-center mx-auto mb-4">
            <span className="text-mocha-bg font-heading font-bold text-xl">M</span>
          </div>
          <h1 className="font-heading text-3xl font-semibold mb-2">Welcome back to the House</h1>
          <p className="text-mocha-textSecondary text-sm">Good to see you again.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <input
              type="email"
              placeholder="Your email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="input-field"
            />
          </div>
          <div>
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              className="input-field"
            />
          </div>
          {error && <p className="text-mocha-error text-sm">{error}</p>}
          <button type="submit" disabled={loading} className="btn-primary w-full">
            {loading ? 'Opening the door...' : 'Enter the House'}
          </button>
        </form>

        <p className="text-center text-sm text-mocha-textMuted mt-6">
          Not a member yet?{' '}
          <Link href="/signup" className="text-mocha-accent hover:text-mocha-accentHover">
            Apply to the House
          </Link>
        </p>

        <div className="mt-6 bg-mocha-surface border border-mocha-border rounded-xl p-4">
          <p className="text-xs text-mocha-textMuted mb-2 font-medium">Demo credentials</p>
          <p className="text-xs text-mocha-textSecondary">Member: alex@mocha.demo / mocha2024</p>
          <p className="text-xs text-mocha-textSecondary">Employer: employer@mocha.demo / mocha2024</p>
        </div>
      </div>
    </div>
  )
}
