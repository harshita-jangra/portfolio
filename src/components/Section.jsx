import { Doodle } from './Doodle.jsx'

/**
 * Shared section wrapper with consistent responsive container width, vertical rhythm,
 * and scroll-margin-top offset for the sticky navigation bar.
 */
export function Section({ id, className = '', children }) {
  return (
    <section id={id} className={`scroll-mt-20 py-16 sm:py-20 lg:py-24 ${className}`.trim()}>
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">{children}</div>
    </section>
  )
}

/**
 * Numbered section heading in the Steel Blueprint style with an optional deterministic doodle.
 */
export function SectionHeading({ order, title, showDoodle = true }) {
  const formattedOrder = String(order).padStart(2, '0')

  return (
    <div className="mb-8 border-b border-border pb-4">
      <p className="font-mono text-xs uppercase tracking-widest text-accent">{formattedOrder}</p>
      <div className="mt-1 flex flex-wrap items-center gap-3">
        <h2 className="min-w-0 break-words font-heading text-[clamp(1.5rem,4.5vw,1.875rem)] font-bold tracking-tight text-text">
          {title}
        </h2>
        {showDoodle && <Doodle order={order} />}
      </div>
    </div>
  )
}
