@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  * { box-sizing: border-box; }
  body { background-color: #1a1208; color: #f5ede0; }
}

@layer components {
  .btn-primary {
    @apply bg-mocha-accent text-mocha-bg font-semibold px-6 py-3 rounded-full hover:bg-mocha-accentHover active:scale-95 transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed;
  }
  .btn-secondary {
    @apply border border-mocha-border text-mocha-textPrimary font-medium px-6 py-3 rounded-full hover:border-mocha-accent hover:text-mocha-accent transition-all duration-150;
  }
  .card {
    @apply bg-mocha-surface border border-mocha-border rounded-2xl p-5;
  }
  .input-field {
    @apply w-full bg-mocha-elevated border border-mocha-border rounded-xl px-4 py-3 text-mocha-textPrimary placeholder-mocha-textMuted focus:outline-none focus:border-mocha-accent transition-colors;
  }
  .badge {
    @apply inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium;
  }
  .founding-badge {
    @apply badge bg-mocha-elevated border border-mocha-accent text-mocha-accent;
  }
  .premium-badge {
    @apply badge bg-mocha-accent text-mocha-bg;
  }
  .topic-badge {
    @apply badge bg-mocha-elevated text-mocha-textSecondary;
  }
}
