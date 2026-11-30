import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-ink-soft/30 bg-ink text-slate-light">
      <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-4 px-6 py-8 sm:flex-row sm:items-center">
        <div className="space-y-1">
          <p className="font-mono text-[11px] uppercase tracking-widest text-slate-light">
            Client Acquisition Health Score™ · ARO Effect Marketing
          </p>
          <p className="text-xs text-slate-light/80">
            Strategic Digital Marketing, LLC
          </p>
        </div>
        <nav aria-label="Legal navigation" className="flex flex-wrap items-center gap-6 text-xs">
          <Link
            href="/privacy"
            className="py-1 text-slate-light transition hover:text-signal hover:underline underline-offset-4"
          >
            Privacy Policy
          </Link>
          <Link
            href="/terms"
            className="py-1 text-slate-light transition hover:text-signal hover:underline underline-offset-4"
          >
            Terms &amp; Conditions
          </Link>
        </nav>
      </div>
    </footer>
  );
}
