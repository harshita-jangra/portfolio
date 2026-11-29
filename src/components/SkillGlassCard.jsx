import { useRef } from 'react'
import { motion } from 'framer-motion'
import { SkillIcon } from './SkillIcon.jsx'

/**
 * Interactive 3D frosted-glass chip for an individual skill.
 * Tracks cursor position via DOM style properties to avoid re-renders on pointer move,
 * and disables 3D tilt cleanly on touch devices or reduced motion.
 */
export function SkillGlassCard({
  skill,
  isSelected,
  onSelect,
  accentColor,
  glowRgba,
  enableTilt,
  variants,
}) {
  const buttonRef = useRef(null)

  const handlePointerMove = (event) => {
    if (!enableTilt || event.pointerType !== 'mouse') return
    const el = buttonRef.current
    if (!el) return

    const rect = el.getBoundingClientRect()
    if (!rect.width || !rect.height) return

    const relX = (event.clientX - rect.left) / rect.width
    const relY = (event.clientY - rect.top) / rect.height

    // Subtle ±7deg perspective tilt + specular light spot tracking cursor
    const rotateY = ((relX - 0.5) * 14).toFixed(2)
    const rotateX = ((0.5 - relY) * 14).toFixed(2)

    el.style.setProperty('--rx', `${rotateX}deg`)
    el.style.setProperty('--ry', `${rotateY}deg`)
    el.style.setProperty('--lift', '-3px')
    el.style.setProperty('--tz', '8px')
    el.style.setProperty('--mx', `${(relX * 100).toFixed(1)}%`)
    el.style.setProperty('--my', `${(relY * 100).toFixed(1)}%`)
  }

  const handlePointerLeave = () => {
    const el = buttonRef.current
    if (!el) return
    el.style.setProperty('--rx', '0deg')
    el.style.setProperty('--ry', '0deg')
    el.style.setProperty('--lift', '0px')
    el.style.setProperty('--tz', '0px')
    el.style.setProperty('--mx', '50%')
    el.style.setProperty('--my', '50%')
  }

  return (
    <motion.li variants={variants} className="min-w-0 [perspective:900px]">
      <button
        ref={buttonRef}
        type="button"
        data-sound-cue="showcaseSlide"
        onClick={onSelect}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        aria-pressed={isSelected}
        style={{
          '--chip-glow': glowRgba,
          transform: enableTilt
            ? 'perspective(850px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg)) translate3d(0, var(--lift, 0px), var(--tz, 0px))'
            : undefined,
        }}
        className={`glass-chip-3d group relative flex min-h-[54px] w-full items-center gap-3 overflow-hidden rounded-xl px-3.5 py-2.5 text-left ${
          isSelected
            ? 'bg-[#101A32]/85 ring-1 ring-[#369BFF]/75 shadow-[0_0_26px_rgba(54,155,255,0.34)]'
            : ''
        }`}
      >
        {/* Cursor-tracking specular glass reflection (hidden cleanly when tilt is disabled) */}
        <span
          aria-hidden="true"
          className={`glass-chip-sheen pointer-events-none absolute inset-0 transition-opacity duration-200 ${
            enableTilt ? 'opacity-0 group-hover:opacity-100' : 'opacity-0'
          }`}
        />

        {/* Diagonal top specular glass sheen */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(122deg,rgba(255,255,255,0.1)_0%,rgba(255,255,255,0.02)_32%,transparent_58%)]"
        />

        {/* Icon pedestal with subtle colored glass glow */}
        <span
          style={{ color: isSelected ? '#F5F7FF' : accentColor }}
          className={`relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#F5F7FF]/12 bg-[#070B18]/70 transition-[transform,filter,border-color,color] duration-200 ${
            isSelected
              ? 'border-[#369BFF]/60 drop-shadow-[0_0_10px_rgba(54,155,255,0.65)]'
              : 'group-hover:scale-105 group-hover:border-[#F5F7FF]/28 group-hover:drop-shadow-[0_0_10px_rgba(54,155,255,0.45)]'
          }`}
        >
          <SkillIcon name={skill.name} className="h-5 w-5" />
        </span>

        <span className="relative z-10 min-w-0 flex-1">
          <span className="block truncate font-mono text-xs font-medium text-[#F5F7FF] sm:text-sm">
            {skill.name}
          </span>
        </span>

        <span
          aria-hidden="true"
          className={`relative z-10 h-1.5 w-1.5 shrink-0 rounded-full transition-all duration-200 ${
            isSelected
              ? 'scale-125 bg-[#369BFF] shadow-[0_0_8px_#369BFF]'
              : 'bg-[#F5F7FF]/20 group-hover:bg-[#369BFF]/80'
          }`}
        />
      </button>
    </motion.li>
  )
}
