import { useRef } from 'react'
import { ArrowUpRight, Code2 } from 'lucide-react'
import { extractHandle } from '../utils/profileHandle.js'

const PLATFORM_THEMES = {
  LeetCode: {
    accentHex: '#369BFF',
    glowRgba: 'rgba(54, 155, 255, 0.36)',
    sheenRgba: 'rgba(54, 155, 255, 0.22)',
    borderGradient:
      'linear-gradient(135deg, rgba(245, 247, 255, 0.40) 0%, rgba(54, 155, 255, 0.62) 32%, rgba(245, 247, 255, 0.08) 65%, rgba(167, 139, 250, 0.42) 100%)',
  },
  Codeforces: {
    accentHex: '#A78BFA',
    glowRgba: 'rgba(167, 139, 250, 0.36)',
    sheenRgba: 'rgba(167, 139, 250, 0.22)',
    borderGradient:
      'linear-gradient(135deg, rgba(245, 247, 255, 0.40) 0%, rgba(167, 139, 250, 0.60) 32%, rgba(245, 247, 255, 0.08) 65%, rgba(236, 72, 153, 0.42) 100%)',
  },
  CodeChef: {
    accentHex: '#369BFF',
    glowRgba: 'rgba(54, 155, 255, 0.34)',
    sheenRgba: 'rgba(167, 139, 250, 0.2)',
    borderGradient:
      'linear-gradient(135deg, rgba(245, 247, 255, 0.38) 0%, rgba(54, 155, 255, 0.56) 30%, rgba(245, 247, 255, 0.08) 64%, rgba(167, 139, 250, 0.46) 100%)',
  },
  HackerRank: {
    accentHex: '#EC4899',
    glowRgba: 'rgba(167, 139, 250, 0.34)',
    sheenRgba: 'rgba(236, 72, 153, 0.2)',
    borderGradient:
      'linear-gradient(135deg, rgba(245, 247, 255, 0.38) 0%, rgba(167, 139, 250, 0.52) 30%, rgba(245, 247, 255, 0.08) 64%, rgba(236, 72, 153, 0.52) 100%)',
  },
}

/**
 * Clean recognizable platform emblems for LeetCode, Codeforces, CodeChef, and HackerRank.
 */
function PlatformLogo({ name, className = 'h-5 w-5' }) {
  switch (name) {
    case 'LeetCode':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
          <path
            d="M14.8 4.2L8.1 10.9C6.8 12.2 6.8 14.3 8.1 15.6L11.5 19C12.8 20.3 14.9 20.3 16.2 19L18.4 16.8"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M11.6 7.4L14.8 4.2M11.4 13.4H19.4"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
        </svg>
      )

    case 'Codeforces':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
          <rect x="4" y="10" width="3.8" height="9" rx="1.1" stroke="currentColor" strokeWidth="1.6" />
          <rect x="10.1" y="5" width="3.8" height="14" rx="1.1" stroke="currentColor" strokeWidth="1.6" />
          <rect x="16.2" y="12.5" width="3.8" height="6.5" rx="1.1" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      )

    case 'CodeChef':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
          <path
            d="M7.5 14.5V17.5C7.5 18.6 9.5 19.5 12 19.5C14.5 19.5 16.5 18.6 16.5 17.5V14.5"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M6.8 14.5C4.8 14.1 3.8 12.2 4.6 10.3C5.3 8.6 7.2 7.8 8.9 8.4C9.5 6.4 11.2 5 13.2 5.3C14.7 5.5 15.9 6.6 16.4 8C18.1 7.9 19.6 9.1 19.8 10.9C20 12.8 18.7 14.2 17.1 14.5H6.8Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </svg>
      )

    case 'HackerRank':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
          <path
            d="M12 2.8L20 7.4V16.6L12 21.2L4 16.6V7.4L12 2.8Z"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <path
            d="M9.2 8.2V15.8M14.8 8.2V15.8M9.2 12H14.8"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      )

    default:
      return <Code2 className={className} aria-hidden="true" />
  }
}

/**
 * Translucent 3D orbital glass card for a coding profile.
 * Orbits along its SVG offset-path on tablet/desktop, pauses on hover/focus,
 * and applies cursor-reactive 3D tilt, scale lift, and blue/violet/pink sheen.
 */
export function ProfileCard({
  platformName,
  url,
  orbitStyle,
  orbitDepthClass = 'profile-orbit-near',
  mobileFloatClass = '',
  enableTilt = false,
  className = '',
}) {
  const cardRef = useRef(null)
  const handle = extractHandle(url)
  const theme = PLATFORM_THEMES[platformName] ?? PLATFORM_THEMES.LeetCode

  const handlePointerMove = (event) => {
    if (!enableTilt || event.pointerType !== 'mouse') return
    const el = cardRef.current
    if (!el) return

    const rect = el.getBoundingClientRect()
    if (!rect.width || !rect.height) return

    const relX = (event.clientX - rect.left) / rect.width
    const relY = (event.clientY - rect.top) / rect.height

    const rotateY = ((relX - 0.5) * 14).toFixed(2)
    const rotateX = ((0.5 - relY) * 14).toFixed(2)

    el.style.setProperty('--rx', `${rotateX}deg`)
    el.style.setProperty('--ry', `${rotateY}deg`)
    el.style.setProperty('--scale', '1.08')
    el.style.setProperty('--tz', '28px')
    el.style.setProperty('--mx', `${(relX * 100).toFixed(1)}%`)
    el.style.setProperty('--my', `${(relY * 100).toFixed(1)}%`)
  }

  const handlePointerLeave = () => {
    const el = cardRef.current
    if (!el) return
    el.style.setProperty('--rx', '0deg')
    el.style.setProperty('--ry', '0deg')
    el.style.setProperty('--scale', '1')
    el.style.setProperty('--tz', '0px')
    el.style.setProperty('--mx', '50%')
    el.style.setProperty('--my', '50%')
  }

  return (
    <li
      style={orbitStyle}
      className={`profile-orbit-node ${orbitDepthClass} min-w-0 [perspective:1100px] ${mobileFloatClass} ${className}`}
    >
      <a
        ref={cardRef}
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        data-sound-cue="cardInteract"
        aria-label={`Open ${platformName} profile (${handle ?? ''}) in a new tab`}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={{
          '--glass-glow': theme.glowRgba,
          '--glass-border-gradient': theme.borderGradient,
          transform: enableTilt
            ? 'perspective(1000px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg)) translate3d(0, 0, var(--tz, 0px)) scale(var(--scale, 1))'
            : undefined,
        }}
        className="glass-panel-3d group relative flex min-h-[82px] w-full items-center justify-between gap-3 overflow-hidden rounded-2xl p-3.5 text-[#F5F7FF] transition-[transform,box-shadow] duration-200 ease-out hover:shadow-[0_28px_68px_-12px_rgba(3,6,16,0.96),0_0_44px_-4px_var(--glass-glow)] sm:min-h-[92px] sm:p-4"
      >
        {/* Cursor-following blue/violet/pink liquid reflection */}
        <span
          aria-hidden="true"
          style={{
            background: `radial-gradient(180px circle at var(--mx, 50%) var(--my, 50%), rgba(245, 247, 255, 0.22), ${theme.sheenRgba} 46%, transparent 74%)`,
          }}
          className={`pointer-events-none absolute inset-0 transition-opacity duration-200 ${
            enableTilt ? 'opacity-0 group-hover:opacity-100' : 'opacity-0'
          }`}
        />

        {/* Diagonal glass reflection sweep on hover */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-18 bg-[linear-gradient(90deg,transparent,rgba(245,247,255,0.18),transparent)] opacity-0 transition-all duration-700 ease-out group-hover:translate-x-[320%] group-hover:opacity-100"
        />

        {/* Static top bevel highlight */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(125deg,rgba(255,255,255,0.13)_0%,rgba(255,255,255,0.02)_32%,transparent_58%)]"
        />

        <div className="relative z-10 flex min-w-0 items-center gap-3">
          <span
            style={{ color: theme.accentHex }}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#F5F7FF]/20 bg-[#070B18]/80 shadow-[inset_0_1px_0_rgba(245,247,255,0.2)] transition-[transform,filter,border-color] duration-200 group-hover:scale-110 group-hover:border-[#F5F7FF]/40 group-hover:drop-shadow-[0_0_14px_rgba(167,139,250,0.7)]"
          >
            <PlatformLogo name={platformName} className="h-5 w-5" />
          </span>

          <div className="min-w-0">
            <h3 className="truncate font-heading text-sm font-bold tracking-tight text-[#F5F7FF] sm:text-base">
              {platformName}
            </h3>
            {handle && (
              <p className="mt-0.5 truncate font-mono text-[11px] text-[#F5F7FF]/80 sm:text-xs">
                {handle}
              </p>
            )}
          </div>
        </div>

        <span className="relative z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#F5F7FF]/14 bg-[#070B18]/60 text-[#369BFF] transition-[border-color,transform,background-color] duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:border-[#A78BFA]/65 group-hover:bg-[#369BFF]/18">
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </span>
      </a>
    </li>
  )
}
