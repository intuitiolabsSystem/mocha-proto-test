'use client'
import { useState } from 'react'
import { Navbar } from '@/components/layout/Navbar'
import { DemoBanner } from '@/components/layout/DemoBanner'
import { jobs, members } from '@/lib/seed-data'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'

export default function ApplyPage() {
  const params = useParams()
  const router = useRouter()
  const job = jobs.find(j => j.id === params.id)
  const [note, setNote] = useState('')
  const [submitted, setSubmitted] = useState(false)

  if (!job) return null
  const poster = members.find(m => m.id === job.postedById)!

  if (submitted) {
    return (
      <div className="min-h-screen bg-mocha-bg">
        <Navbar />
        <div className="max-w-lg mx-auto px-4 py-20 text-center">
          <div className="w-16 h-16 bg-mocha-elevated rounded-full flex items-center justify-center mx-auto mb-6 border border-mocha-success">
            <svg width="28" height="28" fill="none" stroke="#4caf7d" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <h2 className="font-heading text-2xl font-semibold mb-2">You're in {poster.name.split(' ')[0]}'s hands now</h2>
          <p className="text-mocha-textSecondary mb-2">Your application is with {poster.name}.</p>
          <p className="text-mocha-textMuted text-sm mb-8">{poster.name.split(' ')[0]} usually responds within 2 days.</p>
          <div className="flex gap-3 justify-center">
            <Link href="/work" className="btn-secondary">Back to Mocha Work</Link>
            <Link href="/home" className="btn-primary">Back to the House</Link>
          </div>
        </div>
        <DemoBanner />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-mocha-bg">
      <Navbar />
      <div className="max-w-lg mx-auto px-4 py-6">
        <Link href={`/work/${job.id}`} className="text-sm text-mocha-textMuted hover:text-mocha-accent mb-4 block">← Back to role</Link>

        <div className="card mb-4">
          <div className="flex items-center gap-3 mb-4 pb-4 border-b border-mocha-border">
            <img src={poster.avatar} alt={poster.name} className="w-12 h-12 rounded-full object-cover" />
            <div>
              <p className="text-xs text-mocha-textMuted mb-0.5">You're applying through</p>
              <p className="font-semibold">{poster.name}</p>
              <p className="text-sm text-mocha-textSecondary">{poster.title} · {poster.company}</p>
            </div>
          </div>

          <h2 className="font-heading text-xl font-semibold mb-1">{job.title}</h2>
          <p className="text-sm text-mocha-textSecondary mb-6">{job.company} · {job.salary}</p>

          <div className="space-y-4">
            <div>
              <label className="text-xs text-mocha-textMuted uppercase tracking-wider block mb-2">Resume</label>
              <div className="border-2 border-dashed border-mocha-border rounded-xl p-8 text-center hover:border-mocha-accent transition-colors cursor-pointer">
                <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" className="mx-auto mb-2 text-mocha-textMuted">
                  <path d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <p className="text-sm text-mocha-textSecondary">Drop your resume here or <span className="text-mocha-accent">browse</span></p>
                <p className="text-xs text-mocha-textMuted mt-1">PDF or Word — max 5MB</p>
              </div>
            </div>

            <div>
              <label className="text-xs text-mocha-textMuted uppercase tracking-wider block mb-2">A note to {poster.name.split(' ')[0]}</label>
              <textarea
                className="input-field min-h-[100px] resize-none"
                placeholder={`Tell ${poster.name.split(' ')[0]} what caught your attention about this role...`}
                value={note}
                onChange={e => setNote(e.target.value)}
              />
            </div>

            <button className="btn-primary w-full" onClick={() => setSubmitted(true)}>
              Send application to {poster.name.split(' ')[0]}
            </button>
          </div>
        </div>
      </div>
      <DemoBanner />
    </div>
  )
}
