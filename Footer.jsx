import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="border-t border-line bg-ink">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="mb-3 flex items-center gap-2 font-display text-base font-semibold">
              <span className="flex h-7 w-7 items-center justify-center rounded-md border border-reagent/40 bg-reagent/10 font-mono text-xs text-reagent">
                Sh
              </span>
              SHHAHU AI
            </div>
            <p className="max-w-xs font-body text-sm leading-relaxed text-muted">
              Computational chemistry tools and an AI assistant for laboratories,
              chemical plants, and students working the reaction from question to yield.
            </p>
          </div>

          <div>
            <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted">Platform</p>
            <ul className="flex flex-col gap-2 font-body text-sm text-muted">
              <li><Link href="/ai-assistant" className="hover:text-paper">AI Chemistry Assistant</Link></li>
              <li><Link href="/lab-calculators" className="hover:text-paper">Laboratory Calculators</Link></li>
              <li><Link href="/chemical-plants" className="hover:text-paper">Chemical Plants</Link></li>
              <li><Link href="/admin" className="hover:text-paper">Admin Dashboard</Link></li>
            </ul>
          </div>

          <div>
            <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted">Company</p>
            <ul className="flex flex-col gap-2 font-body text-sm text-muted">
              <li><Link href="/about" className="hover:text-paper">About</Link></li>
              <li><Link href="/contact" className="hover:text-paper">Contact</Link></li>
              <li><Link href="/login" className="hover:text-paper">Log in</Link></li>
              <li><Link href="/register" className="hover:text-paper">Register</Link></li>
            </ul>
          </div>

          <div>
            <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted">Status</p>
            <div className="flex items-center gap-2 font-body text-sm text-muted">
              <span className="h-2 w-2 rounded-full bg-reagent shadow-[0_0_8px_2px_rgba(0,194,168,0.6)]" />
              All systems operational
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-line pt-6 font-body text-xs text-muted sm:flex-row sm:items-center">
          <span>© {new Date().getFullYear()} SHHAHU AI. All rights reserved.</span>
          <span className="font-mono">Built for chemists, not around them.</span>
        </div>
      </div>
    </footer>
  );
}
