import { useState } from 'react'
import { identity } from '../data/site.js'

const PORTRAIT_SRC = '/images/harshita-portrait.jpg'
const PORTRAIT_SRCSET = '/images/harshita-portrait-small.jpg 500w, /images/harshita-portrait.jpg 1000w'
const PORTRAIT_SIZES =
  '(max-width: 639px) 260px, (max-width: 767px) 300px, (max-width: 1023px) 290px, 340px'

/**
 * Blueprint-styled portrait frame showing a CSS pencil-sketch render by default
 * with hover (desktop) and tap/keyboard toggle to reveal the real photo.
 */
export function PortraitFrame() {
  const [revealed, setRevealed] = useState(false)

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

      {/* Interactive frame toggle (hover on desktop, tap/Enter/Space on touch/keyboard) */}
      <button
        type="button"
        onClick={() => setRevealed((prev) => !prev)}
        aria-pressed={revealed}
        aria-label={`Toggle ${identity.name}'s portrait between sketch and photo`}
        className="portrait-toggle relative block w-full cursor-pointer overflow-hidden rounded-2xl border-2 border-accent/60 bg-panel/50 p-1.5 text-left shadow-sm dark:border-accent/45 dark:bg-panel/40 dark:shadow-[0_0_28px_var(--accent-glow)]"
      >
        <div className="relative overflow-hidden rounded-xl border border-border">
          {/* Base real photo (always present as fallback when blend modes are unsupported) */}
          <img
            src={PORTRAIT_SRC}
            srcSet={PORTRAIT_SRCSET}
            sizes={PORTRAIT_SIZES}
            width={1000}
            height={1333}
            alt={`Portrait of ${identity.name}`}
            loading="eager"
            fetchPriority="high"
            className="block aspect-[3/4] w-full object-cover object-top"
          />

          {/* CSS pencil-sketch overlay (hidden via CSS unless @supports blend-modes passes) */}
          <div
            aria-hidden="true"
            className={`portrait-sketch-overlay pointer-events-none absolute inset-0 transition-opacity duration-400 ease-out motion-reduce:transition-none ${
              revealed ? 'opacity-0' : 'opacity-100'
            }`}
          >
            <div className="sketch-surface">
              <div className="sketch-composite">
                <div className="sketch-isolation">
                  <img
                    src={PORTRAIT_SRC}
                    srcSet={PORTRAIT_SRCSET}
                    sizes={PORTRAIT_SIZES}
                    width={1000}
                    height={1333}
                    alt=""
                    loading="eager"
                    className="sketch-base block aspect-[3/4] w-full object-cover object-top"
                  />
                  <img
                    src={PORTRAIT_SRC}
                    srcSet={PORTRAIT_SRCSET}
                    sizes={PORTRAIT_SIZES}
                    width={1000}
                    height={1333}
                    alt=""
                    loading="eager"
                    className="sketch-dodge block aspect-[3/4] w-full object-cover object-top"
                  />
                </div>
              </div>
              <div className="sketch-tint" />
            </div>
          </div>

          {/* Soft edge fade blended into theme background */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-xl bg-gradient-to-t from-bg/45 via-transparent to-bg/15 shadow-[inset_0_0_24px_var(--bg)] dark:from-bg/70 dark:to-bg/20"
          />
        </div>
      </button>

      {/* Thin blueprint dimension-line detail and interaction hint */}
      <figcaption className="mt-3 px-1">
        <div aria-hidden="true" className="flex items-center gap-2 text-muted">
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
        </div>
        <p aria-hidden="true" className="mt-1 text-center font-hand text-base text-muted">
          <span className="portrait-hint-hover">hover to see the real me</span>
          <span className="portrait-hint-touch">tap to see the real me</span>
        </p>
      </figcaption>
    </figure>
  )
}
