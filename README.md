'use client'
import { useState } from 'react'
import { Navbar } from '@/components/layout/Navbar'
import { DemoBanner } from '@/components/layout/DemoBanner'
import Link from 'next/link'

const disciplines = ['Software Engineering','Machine Learning','Data Engineering','Data Science','Product','Design','DevOps / Infrastructure','Security']

export default function PostJobPage() {
  const [form, setForm] = useState({ title: '', discipline: '', location: '', salary: '', transformation: '', description: '' })
  const [posted, setPosted] = useState(false)
  const [toast, setToast] = useState('')

  function handlePost() {
    if (!form.title || !form.discipline) return
    setPosted(true)
    setToast('Your role is live in the House.')
    setTimeout(() => setToast(''), 3000)
  }

  function update(field: string, value: string) {
    setForm(prev => ({ ...prev, [field]: value }))
  }

  if (posted) {
    return (
      <div className="min-h-screen bg-mocha-bg">
        <Navbar />
        <div className="max-w-lg mx-auto px-4 py-20 text-center">
          <div className="w-16 h-16 bg-mocha-elevated rounded-full flex items-center justify-center mx-auto mb-6 border border-mocha-success">
            <svg width="28" height="28" fill="none" stroke="#4caf7d" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <h2 className="font-heading text-2xl font-semibold mb-2">Your role is live in the House.</h2>
          <p className="text-mocha-textSecondary mb-6">Members can see it now in Mocha Work.</p>

          {/* Preview card — exactly as members see it */}
          <div className="card text-left mb-6">
            <div className="flex items-center gap-2 mb-2">
              <span className="topic-badge">{form.discipline || 'Engineering'}</span>
            </div>
            <h3 className="font-heading font-semibold mb-0.5">{form.title || 'Senior Engineer'}</h3>
            <p className="text-sm text-mocha-textSecondary mb-1">TechCorp Atlanta · {form.location || 'Atlanta, GA'}</p>
            <p className="text-sm text-mocha-accent font-medium mb-3">{form.salary || 'Competitive'}</p>
            {form.transformation && <p className="text-sm text-mocha-textSecondary italic mb-3">{form.transformation}</p>}
            <div className="flex items-center gap-2 pt-3 border-t border-mocha-border">
              <div className="w-6 h-6 bg-mocha-elevated rounded-full flex items-center justify-center text-xs font-bold">T</div>
              <p className="text-xs text-mocha-textMuted">Posted by TechCorp Atlanta</p>
            </div>
          </div>

          <div className="flex gap-3 justify-center">
            <Link href="/work" className="btn-secondary">View in Mocha Work</Link>
            <Link href="/employer/dashboard" className="btn-primary">Back to dashboard</Link>
          </div>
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

  return (
    <div className="min-h-screen bg-mocha-bg">
      <Navbar />
      <div className="max-w-4xl mx-auto px-4 py-6">
        <Link href="/employer/dashboard" className="text-sm text-mocha-textMuted hover:text-mocha-accent mb-4 block">← Back to dashboard</Link>
        <h1 className="font-heading text-3xl font-semibold mb-6">Post a role</h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Form */}
          <div className="card space-y-4">
            <div>
              <label className="text-xs text-mocha-textMuted uppercase tracking-wider block mb-2">Job title *</label>
              <input className="input-field" placeholder="e.g. Senior Software Engineer" value={form.title} onChange={e => update('title', e.target.value)} />
            </div>
            <div>
              <label className="text-xs text-mocha-textMuted uppercase tracking-wider block mb-2">Discipline *</label>
              <select className="input-field" value={form.discipline} onChange={e => update('discipline', e.target.value)}>
                <option value="">Select discipline</option>
                {disciplines.map(d => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs text-mocha-textMuted uppercase tracking-wider block mb-2">Location</label>
              <input className="input-field" placeholder="e.g. Atlanta, GA (Hybrid)" value={form.location} onChange={e => update('location', e.target.value)} />
            </div>
            <div>
              <label className="text-xs text-mocha-textMuted uppercase tracking-wider block mb-2">Salary range</label>
              <input className="input-field" placeholder="e.g. $150,000 – $190,000" value={form.salary} onChange={e => update('salary', e.target.value)} />
            </div>
            <div>
              <label className="text-xs text-mocha-textMuted uppercase tracking-wider block mb-2">The transformation <span className="normal-case text-mocha-textMuted">(what will they become?)</span></label>
              <input className="input-field" placeholder="e.g. You'll go from IC to leading a team of 8" value={form.transformation} onChange={e => update('transformation', e.target.value)} />
            </div>
            <div>
              <label className="text-xs text-mocha-textMuted uppercase tracking-wider block mb-2">Role description</label>
              <textarea className="input-field min-h-[120px] resize-none" placeholder="Describe the role, team, and what success looks like..." value={form.description} onChange={e => update('description', e.target.value)} />
            </div>
            <button className="btn-primary w-full" onClick={handlePost} disabled={!form.title || !form.discipline}>
              Post to Mocha Work
            </button>
          </div>

          {/* Live preview */}
          <div>
            <p className="text-xs text-mocha-textMuted uppercase tracking-wider mb-3">Preview — how members will see this</p>
            <div className="card">
              <div className="flex items-center gap-2 mb-2">
                {form.discipline && <span className="topic-badge">{form.discipline}</span>}
              </div>
              <h3 className="font-heading font-semibold mb-0.5">{form.title || <span className="text-mocha-textMuted">Role title</span>}</h3>
              <p className="text-sm text-mocha-textSecondary mb-1">TechCorp Atlanta · {form.location || <span className="text-mocha-textMuted">Location</span>}</p>
              {form.salary && <p className="text-sm text-mocha-accent font-medium mb-2">{form.salary}</p>}
              {form.transformation && (
                <div className="bg-mocha-elevated rounded-xl p-3 mb-3 border-l-2 border-mocha-accent">
                  <p className="text-sm italic text-mocha-textSecondary">{form.transformation}</p>
                </div>
              )}
              {form.description && <p className="text-sm text-mocha-textSecondary leading-relaxed mb-3">{form.description}</p>}
              <div className="flex items-center gap-2 pt-3 border-t border-mocha-border">
                <div className="w-6 h-6 bg-mocha-elevated rounded-full flex items-center justify-center text-xs font-bold">T</div>
                <p className="text-xs text-mocha-textMuted">Posted by TechCorp Atlanta</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <DemoBanner />
    </div>
  )
}
