'use client'
import { useState } from 'react'
import { Navbar } from '@/components/layout/Navbar'
import { DemoBanner } from '@/components/layout/DemoBanner'
import { sessions, members } from '@/lib/seed-data'
import Link from 'next/link'
import { useParams } from 'next/navigation'

export default function SessionPage() {
  const params = useParams()
  const session = sessions.find(s => s.id === params.id)
  const [rsvpd, setRsvpd] = useState(false)
  const [showPremiumGate, setShowPremiumGate] = useState(false)
  const [toast, setToast] = useState('')

  if (!session) return <div className="min-h-screen bg-mocha-bg flex items-center justify-center text-mocha-textMuted">Session not found</div>

  const host = members.find(m => m.id === session.hostId)!
  const related = sessions.filter(s => s.id !== session.id && s.topic === session.topic).slice(0, 2)

  function handleRSVP() {
    if (session.premium) { setShowPremiumGate(true); return }
    setRsvpd(true)
    setToast(`You're going to ${session.title.substring(0, 30)}... — see you then!`)
    setTimeout(() => setToast(''), 3000)
  }

  return (
    <div className="min-h-screen bg-mocha-bg">
      <Navbar />
      <div className="max-w-2xl mx-auto px-4 py-6">
        <Link href="/circle" className="text-sm text-mocha-textMuted hover:text-mocha-accent mb-4 block">← Back to Circle</Link>

        <div className="card mb-4">
          <div className="flex gap-2 mb-3">
            {session.premium && <span className="premium-badge">PREMIUM</span>}
            <span className="topic-badge">{session.topic}</span>
          </div>
          <h1 className="font-heading text-2xl font-semibold mb-4 leading-snug">{session.title}</h1>

          {/* Host */}
          <div className="flex items-center gap-3 mb-4 pb-4 border-b border-mocha-border">
            <img src={host.avatar} alt={host.name} className="w-12 h-12 rounded-full object-cover" />
            <div className="flex-1">
              <p className="font-semibold">{host.name}</p>
              <p className="text-sm text-mocha-textSecondary">{host.title} · {host.company}</p>
            </div>
            <Link href={`/meet/${host.id}`} className="text-sm text-mocha-accent hover:text-mocha-accentHover">Say hello →</Link>
          </div>

          <div className="flex items-center gap-6 mb-4 text-sm text-mocha-textSecondary">
            <span>📅 {session.date}</span>
            <span>🪑 {session.spotsLeft} of {session.spotsTotal} spots left</span>
          </div>

          <p className="text-sm text-mocha-textSecondary leading-relaxed mb-6">{session.description}</p>

          {rsvpd ? (
            <div className="bg-mocha-elevated border border-mocha-success rounded-xl p-4 text-center">
              <p className="text-mocha-success font-medium">You're in ✓</p>
              <p className="text-sm text-mocha-textSecondary mt-1">We'll send you a reminder before the session.</p>
            </div>
          ) : (
            <button onClick={handleRSVP} className="btn-primary w-full">
              {session.premium ? 'RSVP — Premium Session' : 'Save my spot'}
            </button>
          )}
        </div>

        {related.length > 0 && (
          <div>
            <h3 className="font-heading font-semibold mb-3">Other sessions you'd like</h3>
            <div className="space-y-3">
              {related.map(s => {
                const h = members.find(m => m.id === s.hostId)!
                return (
                  <Link key={s.id} href={`/circle/${s.id}`} className="card hover:border-mocha-accent transition-colors flex items-center gap-4">
                    <img src={h.avatar} alt={h.name} className="w-10 h-10 rounded-full object-cover" />
                    <div>
                      <p className="font-medium text-sm">{s.title}</p>
                      <p className="text-xs text-mocha-textMuted">{s.date} · {s.spotsLeft} spots left</p>
                    </div>
                  </Link>
                )
              })}
            </div>
          </div>
        )}
      </div>

      {/* Premium gate modal */}
      {showPremiumGate && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 px-4">
          <div className="bg-mocha-surface border border-mocha-border rounded-2xl p-6 max-w-sm w-full">
            <h3 className="font-heading text-xl font-semibold mb-2">This session is for Mocha Premium</h3>
            <p className="text-sm text-mocha-textSecondary mb-1">Premium gives you access to all Circle sessions, priority matching, and more.</p>
            <p className="text-2xl font-heading font-bold text-mocha-accent mb-6">$14 / month</p>
            <button className="btn-primary w-full mb-3">Upgrade to Premium</button>
            <button onClick={() => setShowPremiumGate(false)} className="btn-secondary w-full">Maybe later</button>
          </div>
        </div>
      )}

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-20 left-1/2 -translate-x-1/2 bg-mocha-elevated border border-mocha-accent rounded-xl px-4 py-3 text-sm text-mocha-textPrimary shadow-xl z-50">
          {toast}
        </div>
      )}
      <DemoBanner />
    </div>
  )
}
