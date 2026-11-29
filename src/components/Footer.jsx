import { ArrowUp, ArrowUpRight } from 'lucide-react'
import { identity, links } from '../data/site.js'

const CURRENT_YEAR = new Date().getFullYear()

/**
 * Minimal futuristic footer with dynamic year, builder attribution,
 * social links, and an accessible back-to-top anchor.
 */
export function Footer() {
  const socialLinks = [
    links.github ? { label: 'GitHub', href: links.github } : null,
    links.linkedin ? { label: 'LinkedIn', href: links.linkedin } : null,
  ].filter(Boolean)

  return (
    <footer className="relative border-t border-[#F5F7FF]/10 bg-[#050814]/60 pt-8 pr-[env(safe-area-inset-right)] pb-[calc(2rem+env(safe-area-inset-bottom))] pl-[env(safe-area-inset-left)] text-[#F5F7FF] backdrop-blur-md">
      {/* Subtle luminous hairline glow across footer top edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent_5%,rgba(54,155,255,0.45)_30%,rgba(167,139,250,0.4)_60%,rgba(236,72,153,0.35)_85%,transparent_95%)]"
      />

      <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-4 px-6 sm:flex-row sm:px-10 lg:px-14">
        <div className="flex flex-col items-center gap-1 text-center sm:items-start sm:text-left">
          <p className="font-heading text-sm font-medium text-[#F5F7FF]">
            Designed &amp; Built by {identity.name}
          </p>
          <p className="font-mono text-xs text-[#F5F7FF]/60">© {CURRENT_YEAR} {identity.name}</p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4">
          {socialLinks.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${item.label} profile (opens in a new tab)`}
              className="inline-flex min-h-[44px] items-center gap-1 font-mono text-xs text-[#F5F7FF]/75 transition-colors duration-150 hover:text-[#369BFF]"
            >
              <span>{item.label}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          ))}

          <a
            href="#hero"
            data-magnetic="true"
            aria-label="Back to top"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#F5F7FF]/16 bg-[#101A32]/75 px-3.5 py-2 font-mono text-xs text-[#F5F7FF] backdrop-blur-md transition-colors duration-150 hover:border-[#369BFF]/70 hover:text-[#369BFF]"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  )
}
