'use client';

import Link from 'next/link';
import { useState } from 'react';
import { usePathname } from 'next/navigation';

const LINKS = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/ai-assistant', label: 'AI Assistant' },
  { href: '/chemical-plants', label: 'Chemical Plants' },
  { href: '/lab-calculators', label: 'Lab Calculators' },
  { href: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-ink/85 backdrop-blur-md">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
        <Link href="/" className="flex items-center gap-2.5 font-display text-lg font-semibold tracking-tight">
          <span className="flex h-8 w-8 items-center justify-center rounded-md border border-reagent/40 bg-reagent/10 font-mono text-sm text-reagent">
            Sh
          </span>
          <span>
            SHHAHU <span className="text-reagent">AI</span>
          </span>
        </Link>

        <div className="hidden items-center gap-7 lg:flex">
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`link-underline pb-1 font-body text-sm ${
                pathname === l.href ? 'text-paper' : 'text-muted hover:text-paper'
              }`}
            >
              {l.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/login"
            className="font-body text-sm text-muted hover:text-paper"
          >
            Log in
          </Link>
          <Link
            href="/register"
            className="rounded-md bg-reagent px-4 py-2 font-body text-sm font-medium text-ink transition hover:bg-reagent/90"
          >
            Get started
          </Link>
        </div>

        <button
          aria-label="Toggle menu"
          onClick={() => setOpen(!open)}
          className="flex h-9 w-9 items-center justify-center rounded-md border border-line lg:hidden"
        >
          <span className="font-mono text-sm">{open ? '×' : '≡'}</span>
        </button>
      </nav>

      {open && (
        <div className="border-t border-line px-5 pb-6 pt-2 lg:hidden">
          <div className="flex flex-col gap-4 pt-3">
            {LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="font-body text-sm text-muted hover:text-paper"
              >
                {l.label}
              </Link>
            ))}
            <div className="mt-2 flex gap-3 border-t border-line pt-4">
              <Link
                href="/login"
                onClick={() => setOpen(false)}
                className="flex-1 rounded-md border border-line py-2 text-center font-body text-sm text-paper"
              >
                Log in
              </Link>
              <Link
                href="/register"
                onClick={() => setOpen(false)}
                className="flex-1 rounded-md bg-reagent py-2 text-center font-body text-sm font-medium text-ink"
              >
                Get started
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
