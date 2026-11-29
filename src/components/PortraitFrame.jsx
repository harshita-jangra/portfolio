import { identity } from '../data/site.js'

/**
 * Blueprint-styled portrait frame with technical corner marks, dimension line,
 * soft edge fade, and responsive srcset image.
 */
export function PortraitFrame() {
  return (
    <figure className="relative z-10 mx-auto w-full max-w-[260px] sm:max-w-[300px] md:max-w-[340px]">
      {/* Technical blueprint corner registration marks */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-2 -left-2 h-4 w-4 border-t-2 border-l-2 border-accent"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-2 -right-2 h-4 w-4 border-t-2 border-r-2 border-accent"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-2 -left-2 h-4 w-4 border-b-2 border-l-2 border-accent"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-2 -right-2 h-4 w-4 border-b-2 border-r-2 border-accent"
      />

      {/* Main frame with dark/light border treatment */}
      <div className="relative overflow-hidden rounded-2xl border-2 border-accent/60 bg-panel/50 p-1.5 shadow-sm dark:border-accent/45 dark:bg-panel/40 dark:shadow-[0_0_28px_var(--accent-glow)]">
        <div className="relative overflow-hidden rounded-xl border border-border">
          <img
            src="/images/harshita-portrait.jpg"
            srcSet="/images/harshita-portrait-small.jpg 500w, /images/harshita-portrait.jpg 1000w"
            sizes="(max-width: 767px) 260px, 340px"
            width={1000}
            height={1333}
            alt={`Portrait of ${identity.name}`}
            loading="eager"
            fetchPriority="high"
            className="block aspect-[3/4] w-full object-cover object-top"
          />

          {/* Soft edge fade blended into theme background */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-xl bg-gradient-to-t from-bg/45 via-transparent to-bg/15 shadow-[inset_0_0_24px_var(--bg)] dark:from-bg/70 dark:to-bg/20"
          />
        </div>
      </div>

      {/* Thin blueprint dimension-line detail */}
      <figcaption aria-hidden="true" className="mt-3 flex items-center gap-2 px-1 text-muted">
        <svg
          viewBox="0 0 120 12"
          fill="none"
          className="h-3 w-full text-accent/70"
          preserveAspectRatio="none"
        >
          <line x1="1" y1="2" x2="1" y2="10" stroke="currentColor" strokeWidth="1.2" />
          <line x1="1" y1="6" x2="119" y2="6" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
          <line x1="119" y1="2" x2="119" y2="10" stroke="currentColor" strokeWidth="1.2" />
        </svg>
        <span className="shrink-0 font-mono text-[10px] tracking-widest uppercase">3:4</span>
      </figcaption>
    </figure>
  )
}
