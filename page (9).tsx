import { Navbar } from '@/components/layout/Navbar'
import { DemoBanner } from '@/components/layout/DemoBanner'
import { jobs, members } from '@/lib/seed-data'
import Link from 'next/link'

export default function WorkPage() {
  return (
    <div className="min-h-screen bg-mocha-bg">
      <Navbar />
      <div className="max-w-4xl mx-auto px-4 py-6">
        <div className="mb-6">
          <h1 className="font-heading text-3xl font-semibold mb-1">Mocha Work</h1>
          <p className="text-mocha-textSecondary">Roles posted by members. Apply through someone who'll actually read your resume.</p>
        </div>

        <div className="flex gap-3 mb-6">
          <input className="input-field flex-1" placeholder="Search roles..." />
          <select className="input-field w-48">
            <option>All disciplines</option>
            <option>Software Engineering</option>
            <option>Machine Learning</option>
            <option>Data Science</option>
            <option>Design</option>
          </select>
        </div>

        {/* AI matched section */}
        <div className="card mb-6">
          <p className="text-xs text-mocha-textMuted uppercase tracking-wider mb-3">AI-matched for you</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {jobs.slice(0, 3).map(job => {
              const poster = members.find(m => m.id === job.postedById)!
              return (
                <Link key={job.id} href={`/work/${job.id}`} className="bg-mocha-elevated rounded-xl p-3 hover:border hover:border-mocha-accent transition-colors">
                  <p className="font-medium text-sm mb-1">{job.title}</p>
                  <p className="text-xs text-mocha-textMuted">{job.company} · {job.salary}</p>
                  <div className="flex items-center gap-1.5 mt-2">
                    <img src={poster.avatar} alt={poster.name} className="w-4 h-4 rounded-full object-cover" />
                    <p className="text-xs text-mocha-textSecondary">Posted by {poster.name.split(' ')[0]}</p>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>

        {/* All jobs */}
        <div className="space-y-4">
          {jobs.map(job => {
            const poster = members.find(m => m.id === job.postedById)!
            return (
              <div key={job.id} className="card hover:border-mocha-accent transition-colors">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="topic-badge">{job.discipline}</span>
                    </div>
                    <h3 className="font-heading font-semibold mb-0.5">{job.title}</h3>
                    <p className="text-sm text-mocha-textSecondary mb-1">{job.company} · {job.location}</p>
                    <p className="text-sm text-mocha-accent font-medium mb-3">{job.salary}</p>
                    <p className="text-sm text-mocha-textSecondary italic mb-4">{job.transformation}</p>

                    <div className="flex items-center gap-3 pt-3 border-t border-mocha-border">
                      <img src={poster.avatar} alt={poster.name} className="w-8 h-8 rounded-full object-cover" />
                      <div className="flex-1">
                        <p className="text-xs text-mocha-textMuted">Posted by</p>
                        <p className="text-sm font-medium">{poster.name} · {poster.title}</p>
                      </div>
                      <Link href={`/meet/${poster.id}`} className="text-sm text-mocha-accent hover:text-mocha-accentHover">Say hello →</Link>
                    </div>
                  </div>
                  <Link href={`/work/${job.id}`} className="btn-primary text-sm whitespace-nowrap">View role</Link>
                </div>
              </div>
            )
          })}
        </div>
      </div>
      <DemoBanner />
    </div>
  )
}
