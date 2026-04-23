'use client'
import { useState } from 'react'
import { Navbar } from '@/components/layout/Navbar'
import { DemoBanner } from '@/components/layout/DemoBanner'
import { members } from '@/lib/seed-data'

const broughtIn = members.filter(m => !m.foundingMember)

export default function InvitePage() {
  const me = members[0]
  const [copied, setCopied] = useState(false)
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)
  const [toast, setToast] = useState('')

  function handleCopy() {
    navigator.clipboard.writeText(`https://mocha.house/join?ref=${me.id}`)
    setCopied(true)
    setToast('Link copied to clipboard')
    setTimeout(() => { setCopied(false); setToast('') }, 3000)
  }

  function handleEmailInvite() {
    if (!email) return
    setSent(true)
    setEmail('')
    setToast('Invite sent — we'll let you know when they join.')
    setTimeout(() => { setSent(false); setToast('') }, 3000)
  }

  return (
    <div className="min-h-screen bg-mocha-bg">
      <Navbar />
      <div className="max-w-lg mx-auto px-4 py-10">
        <div className="text-center mb-8">
          <h1 className="font-heading text-3xl font-semibold mb-2">The House is better with more people in it.</h1>
          <p className="text-mocha-textSecondary">Anyone come to mind?</p>
        </div>

        {/* Share card */}
        <div className="card mb-6 text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <img src={me.avatar} alt={me.name} className="w-12 h-12 rounded-full object-cover" />
            <div className="text-left">
              <p className="font-semibold">{me.name} thinks you'd like it in here.</p>
              <p className="text-sm text-mocha-textMuted">mocha.house/join?ref={me.id}</p>
            </div>
          </div>
          <button
            onClick={handleCopy}
            className={`btn-primary w-full transition-all ${copied ? 'bg-mocha-success' : ''}`}
          >
            {copied ? '✓ Link copied' : 'Copy invite link'}
          </button>
        </div>

        {/* Email invite */}
        <div className="card mb-6">
          <h3 className="font-heading font-semibold mb-3">Invite by email</h3>
          <div className="flex gap-2">
            <input
              type="email"
              className="input-field flex-1"
              placeholder="Their email address"
              value={email}
              onChange={e => setEmail(e.target.value)}
            />
            <button className="btn-primary whitespace-nowrap" onClick={handleEmailInvite}>
              {sent ? 'Sent ✓' : 'Send invite'}
            </button>
          </div>
          <p className="text-xs text-mocha-textMuted mt-2">They'll get a personal note from you — not a mass email.</p>
        </div>

        {/* Members brought in */}
        <div className="card">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-heading font-semibold">Members you've brought in</h3>
            <span className="text-2xl font-heading font-bold text-mocha-accent">{me.broughtIn}</span>
          </div>
          {broughtIn.length > 0 ? (
            <div className="space-y-3">
              {broughtIn.map(m => (
                <div key={m.id} className="flex items-center gap-3">
                  <img src={m.avatar} alt={m.name} className="w-8 h-8 rounded-full object-cover" />
                  <div>
                    <p className="text-sm font-medium">{m.name}</p>
                    <p className="text-xs text-mocha-textMuted">{m.title} · {m.company}</p>
                  </div>
                  <span className="ml-auto text-xs text-mocha-success">In the House ✓</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-mocha-textSecondary">Nobody yet — be the first to bring someone in.</p>
          )}
        </div>

        <p className="text-center text-xs text-mocha-textMuted mt-6">Bring someone in — not share your referral code.<br />The language matters.</p>
      </div>

      {toast && (
        <div className="fixed bottom-20 left-1/2 -translate-x-1/2 bg-mocha-elevated border border-mocha-accent rounded-xl px-4 py-3 text-sm text-mocha-textPrimary shadow-xl z-50">
          {toast}
        </div>
      )}
      <DemoBanner />
    </div>
  )
}
