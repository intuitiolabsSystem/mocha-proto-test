import { Navbar } from '@/components/layout/Navbar'
import { DemoBanner } from '@/components/layout/DemoBanner'
import { sessions, members } from '@/lib/seed-data'
import Link from 'next/link'

export default function CirclePage() {
  return (
    <div className="min-h-screen bg-mocha-bg">
      <Navbar />
      <div className="max-w-4xl mx-auto px-4 py-6">
        <div className="mb-6">
          <h1 className="font-heading text-3xl font-semibold mb-1">Mocha Circle</h1>
          <p className="text-mocha-textSecondary">Mentorship sessions from people who've been where you're going.</p>
        </div>

        <div className="flex gap-2 mb-6">
          {['All','Free','Premium'].map(f => (
            <button key={f} className={`px-4 py-1.5 rounded-full text-sm border transition-all ${f === 'All' ? 'border-mocha-accent text-mocha-accent bg-mocha-elevated' : 'border-mocha-border text-mocha-textSecondary hover:border-mocha-accent'}`}>{f}</button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {sessions.map(session => {
            const host = members.find(m => m.id === session.hostId)!
            return (
              <Link key={session.id} href={`/circle/${session.id}`} className="card hover:border-mocha-accent transition-colors block">
                <div className="flex items-center gap-2 mb-2">
                  {session.premium && <span className="premium-badge">PREMIUM</span>}
                  <span className="topic-badge">{session.topic}</span>
                </div>
                <h3 className="font-heading font-semibold mb-3 leading-snug">{session.title}</h3>
                <div className="flex items-center gap-3 mb-3">
                  <img src={host.avatar} alt={host.name} className="w-8 h-8 rounded-full object-cover" />
                  <div>
                    <p className="text-sm font-medium">{host.name}</p>
                    <p className="text-xs text-mocha-textMuted">{host.title}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between text-xs text-mocha-textMuted pt-3 border-t border-mocha-border">
                  <span>{session.date}</span>
                  <span>{session.spotsLeft} spots left</span>
                </div>
              </Link>
            )
          })}
        </div>
      </div>
      <DemoBanner />
    </div>
  )
}
