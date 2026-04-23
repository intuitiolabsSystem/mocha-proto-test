import Link from 'next/link'

export default function DemoPage() {
  return (
    <div className="min-h-screen bg-mocha-bg flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-10">
          <div className="w-14 h-14 bg-mocha-textPrimary rounded-2xl flex items-center justify-center mx-auto mb-4">
            <span className="text-mocha-bg font-heading font-bold text-2xl">M</span>
          </div>
          <h1 className="font-heading text-3xl font-semibold mb-2">Mocha Platform</h1>
          <p className="text-mocha-textSecondary">Community-first professional networking for Black STEM professionals.</p>
          <p className="text-xs text-mocha-textMuted mt-2 bg-mocha-elevated inline-block px-3 py-1 rounded-full">Prototype · Built by Intuitio Labs</p>
        </div>

        <div className="space-y-3 mb-8">
          <div className="card">
            <p className="text-xs text-mocha-textMuted uppercase tracking-wider mb-3">Member View</p>
            <div className="flex items-center gap-3 mb-4">
              <img src="https://i.pravatar.cc/150?img=11" alt="Alex" className="w-10 h-10 rounded-full object-cover" />
              <div>
                <p className="font-medium text-sm">Alex Johnson</p>
                <p className="text-xs text-mocha-textMuted">Software Engineer · Microsoft</p>
              </div>
            </div>
            <div className="bg-mocha-elevated rounded-xl p-3 mb-4 text-xs text-mocha-textSecondary space-y-1">
              <p><span className="text-mocha-textMuted">Email:</span> alex@mocha.demo</p>
              <p><span className="text-mocha-textMuted">Password:</span> mocha2024</p>
            </div>
            <Link href="/login" className="btn-primary w-full text-center block">Enter as Member</Link>
          </div>

          <div className="card">
            <p className="text-xs text-mocha-textMuted uppercase tracking-wider mb-3">Employer View</p>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-mocha-elevated rounded-full flex items-center justify-center font-bold text-mocha-accent">T</div>
              <div>
                <p className="font-medium text-sm">TechCorp Atlanta</p>
                <p className="text-xs text-mocha-textMuted">Employer account</p>
              </div>
            </div>
            <div className="bg-mocha-elevated rounded-xl p-3 mb-4 text-xs text-mocha-textSecondary space-y-1">
              <p><span className="text-mocha-textMuted">Email:</span> employer@mocha.demo</p>
              <p><span className="text-mocha-textMuted">Password:</span> mocha2024</p>
            </div>
            <Link href="/employer/dashboard" className="btn-secondary w-full text-center block">Enter as Employer</Link>
          </div>
        </div>

        <div className="card">
          <p className="text-xs text-mocha-textMuted uppercase tracking-wider mb-3">Prototype scope</p>
          <div className="space-y-2">
            {[
              { label: 'Onboarding & Profile', route: '/onboarding', status: 'Full' },
              { label: 'Home Feed', route: '/home', status: 'Full' },
              { label: 'Mocha Meet', route: '/meet', status: 'Full' },
              { label: 'Mocha Circle', route: '/circle', status: 'Full' },
              { label: 'Mocha Work', route: '/work', status: 'Full' },
              { label: 'Employer View', route: '/employer/dashboard', status: 'Full' },
              { label: 'Invite to the House', route: '/invite', status: 'Full' },
              { label: 'Academy', route: '/academy', status: 'Stub' },
              { label: 'Messaging', route: '/messages', status: 'Stub' },
            ].map(item => (
              <Link key={item.route} href={item.route} className="flex items-center justify-between text-sm hover:text-mocha-accent transition-colors">
                <span className="text-mocha-textSecondary">{item.label}</span>
                <span className={`text-xs ${item.status === 'Full' ? 'text-mocha-success' : 'text-mocha-warning'}`}>
                  {item.status === 'Full' ? '✓ Full' : '~ Stub'}
                </span>
              </Link>
            ))}
          </div>
        </div>

        <p className="text-center text-xs text-mocha-textMuted mt-6">
          ✦ Started in Atlanta · Now welcoming founding members across the country ✦
        </p>
      </div>
    </div>
  )
}
