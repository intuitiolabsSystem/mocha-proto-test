import { Navbar } from '@/components/layout/Navbar'
import { DemoBanner } from '@/components/layout/DemoBanner'
import { jobs, members } from '@/lib/seed-data'
import Link from 'next/link'
import { notFound } from 'next/navigation'

export function generateStaticParams() {
  return jobs.map(j => ({ id: j.id }))
}

export default function JobDetailPage({ params }: { params: { id: string } }) {
  const job = jobs.find(j => j.id === params.id)
  if (!job) notFound()
  const poster = members.find(m => m.id === job.postedById)!
  const related = jobs.filter(j => j.id !== job.id && j.discipline === job.discipline).slice(0, 2)

  return (
    <div className="min-h-screen bg-mocha-bg">
      <Navbar />
      <div className="max-w-2xl mx-auto px-4 py-6">
        <Link href="/work" className="text-sm text-mocha-textMuted hover:text-mocha-accent mb-4 block">← Back to Mocha Work</Link>

        <div className="card mb-4">
          <span className="topic-badge mb-3 inline-block">{job.discipline}</span>
          <h1 className="font-heading text-2xl font-semibold mb-1">{job.title}</h1>
          <p className="text-mocha-textSecondary mb-1">{job.company} · {job.location}</p>
          <p className="text-mocha-accent font-semibold text-lg mb-4">{job.salary}</p>

          {/* Transformation statement */}
          <div className="bg-mocha-elevated rounded-xl p-4 mb-4 border-l-2 border-mocha-accent">
            <p className="text-sm font-medium italic">{job.transformation}</p>
          </div>

          <p className="text-sm text-mocha-textSecondary leading-relaxed mb-6">{job.description}</p>

          {/* Posted by */}
          <div className="flex items-center gap-3 mb-6 pb-6 border-b border-mocha-border">
            <img src={poster.avatar} alt={poster.name} className="w-12 h-12 rounded-full object-cover" />
            <div className="flex-1">
              <p className="text-xs text-mocha-textMuted mb-0.5">Posted by a member</p>
              <p className="font-semibold">{poster.name}</p>
              <p className="text-sm text-mocha-textSecondary">{poster.title} · {poster.company}</p>
            </div>
            <Link href={`/meet/${poster.id}`} className="text-sm text-mocha-accent hover:text-mocha-accentHover">Say hello →</Link>
          </div>

          <Link href={`/work/${job.id}/apply`} className="btn-primary w-full text-center block">
            Apply through {poster.name.split(' ')[0]}
          </Link>
        </div>

        {related.length > 0 && (
          <div>
            <h3 className="font-heading font-semibold mb-3">Other roles you might like</h3>
            <div className="space-y-3">
              {related.map(j => {
                const p = members.find(m => m.id === j.postedById)!
                return (
                  <Link key={j.id} href={`/work/${j.id}`} className="card hover:border-mocha-accent transition-colors flex items-center gap-4">
                    <div className="flex-1">
                      <p className="font-medium text-sm">{j.title}</p>
                      <p className="text-xs text-mocha-textMuted">{j.company} · {j.salary}</p>
                      <p className="text-xs text-mocha-textSecondary mt-1">Posted by {p.name}</p>
                    </div>
                  </Link>
                )
              })}
            </div>
          </div>
        )}
      </div>
      <DemoBanner />
    </div>
  )
}
