import { identity } from '../data/site.js'

const CURRENT_YEAR = new Date().getFullYear()

/**
 * Minimal footer displaying the copyright notice from site data.
 */
export function Footer() {
  return (
    <footer className="border-t border-border bg-bg py-6">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <p className="font-mono text-xs text-muted">
          © {CURRENT_YEAR} {identity.name}
        </p>
      </div>
    </footer>
  )
}
