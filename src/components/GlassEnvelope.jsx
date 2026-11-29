import { motion } from 'framer-motion'
import { FolderOpen } from 'lucide-react'

/**
 * Interactive 3D frosted-glass folder/envelope showing fanned project card previews
 * inside a translucent navy pocket with electric-blue and crimson luminous bevels.
 */
export function GlassEnvelope({
  projects,
  phase,
  envelopeRef,
  onOpen,
  shouldReduceMotion,
}) {
  const isActivating = phase === 'activating'
  const isOpenOrRevealing = phase === 'open' || phase === 'revealing'
  const isClosing = phase === 'closing'
  const flapOpen = isActivating || isOpenOrRevealing

  const previewProjects = projects.slice(0, 3)

  return (
    <div className="relative mx-auto flex w-full max-w-[440px] flex-col items-center sm:max-w-[520px]">
      <motion.button
        ref={envelopeRef}
        type="button"
        data-sound-cue="envelopeOpen"
        onClick={onOpen}
        disabled={phase !== 'closed'}
        aria-label={`Open ${projects.length} project cards folder`}
        animate={
          shouldReduceMotion
            ? { opacity: 1, scale: 1 }
            : isActivating
              ? { scale: 1.04, y: -6, rotateX: 3 }
              : isClosing
                ? { scale: 0.98, y: 0, rotateX: 0 }
                : { scale: 1, y: 0, rotateX: 0 }
        }
        whileHover={
          !shouldReduceMotion && phase === 'closed'
            ? { y: -6, scale: 1.015 }
            : undefined
        }
        transition={{ duration: shouldReduceMotion ? 0 : 0.32, ease: [0.22, 1, 0.36, 1] }}
        className={`group relative w-full cursor-pointer text-left [perspective:1400px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#369BFF] ${
          phase === 'closed' && !shouldReduceMotion ? 'envelope-float' : ''
        }`}
      >
        {/* Soft ambient shadow & dual electric-blue / crimson back aura */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute -inset-6 -z-10 rounded-[2.5rem] transition-opacity duration-300 ${
            isActivating ? 'opacity-100' : 'opacity-75 group-hover:opacity-100'
          }`}
          style={{
            backgroundImage:
              'radial-gradient(52% 62% at 24% 48%, rgba(54, 155, 255, 0.24), transparent 72%), radial-gradient(52% 62% at 78% 52%, rgba(197, 31, 80, 0.24), transparent 74%)',
            filter: 'blur(26px)',
          }}
        />

        {/* Back folder tab peeking cleanly at top-left */}
        <div className="relative z-0 ml-5 inline-flex items-center gap-2 rounded-t-xl border border-b-0 border-[#F5F7FF]/20 bg-[#101A32]/80 px-4 py-1.5 backdrop-blur-md">
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rounded-full bg-[#369BFF] shadow-[0_0_8px_#369BFF]"
          />
          <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#F5F7FF]/80">
            03 // {String(projects.length).padStart(2, '0')} Projects
          </span>
        </div>

        {/* Main 3D glass folder body */}
        <div className="relative h-[265px] w-full [transform-style:preserve-3d] sm:h-[305px]">
          {/* Back translucent smoky glass plate */}
          <div
            style={{
              '--glass-glow': isActivating ? 'rgba(54, 155, 255, 0.34)' : 'rgba(54, 155, 255, 0.2)',
              '--glass-border-gradient':
                'linear-gradient(135deg, rgba(245, 247, 255, 0.34) 0%, rgba(54, 155, 255, 0.48) 32%, rgba(245, 247, 255, 0.08) 64%, rgba(197, 31, 80, 0.38) 100%)',
            }}
            className="glass-panel-3d absolute inset-0 rounded-3xl rounded-tl-xl"
          />

          {/* Fanned miniature project card previews nestled inside the glass pocket */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-4 top-3 bottom-6 z-10 flex items-center justify-center overflow-hidden rounded-2xl sm:inset-x-6"
          >
            {previewProjects.map((proj, idx) => {
              const restingTransforms = [
                'translateX(-22%) translateY(-10px) rotate(-7deg)',
                'translateX(0%) translateY(-18px) rotate(0deg)',
                'translateX(22%) translateY(-8px) rotate(7deg)',
              ]
              const liftTransforms = [
                'translateX(-26%) translateY(-38px) rotate(-10deg) scale(1.04)',
                'translateX(0%) translateY(-48px) rotate(0deg) scale(1.06)',
                'translateX(26%) translateY(-34px) rotate(10deg) scale(1.04)',
              ]

              return (
                <div
                  key={proj.id}
                  style={{
                    transform: flapOpen ? liftTransforms[idx] : restingTransforms[idx],
                    zIndex: idx === 1 ? 12 : 10,
                  }}
                  className="absolute bottom-4 flex h-[155px] w-[132px] flex-col justify-between rounded-xl border border-[#F5F7FF]/22 bg-[linear-gradient(145deg,rgba(26,40,76,0.92)_0%,rgba(10,16,34,0.9)_100%)] p-3 shadow-[0_14px_30px_rgba(3,6,16,0.75)] backdrop-blur-md transition-transform duration-300 ease-out group-hover:-translate-y-2 sm:h-[180px] sm:w-[162px] sm:p-3.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[9px] text-[#369BFF]">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="h-1.5 w-6 rounded-full bg-[#F5F7FF]/20" />
                  </div>
                  <div>
                    <p className="truncate font-heading text-xs font-bold text-[#F5F7FF] sm:text-sm">
                      {proj.title}
                    </p>
                    <p className="mt-1 line-clamp-2 font-body text-[10px] leading-snug text-[#F5F7FF]/60">
                      {proj.summary}
                    </p>
                  </div>
                  <div className="flex gap-1">
                    <span className="h-1.5 w-8 rounded-full bg-[#369BFF]/55" />
                    <span className="h-1.5 w-5 rounded-full bg-[#C51F50]/45" />
                  </div>
                </div>
              )
            })}
          </div>

          {/* Front smoky frosted-glass pocket covering the lower portion of stacked cards */}
          <div
            style={{
              '--glass-glow': isActivating ? 'rgba(197, 31, 80, 0.34)' : 'rgba(54, 155, 255, 0.22)',
              '--glass-border-gradient': isActivating
                ? 'linear-gradient(135deg, rgba(54, 155, 255, 0.72) 0%, rgba(245, 247, 255, 0.42) 48%, rgba(197, 31, 80, 0.72) 100%)'
                : 'linear-gradient(135deg, rgba(245, 247, 255, 0.32) 0%, rgba(54, 155, 255, 0.44) 30%, rgba(245, 247, 255, 0.08) 64%, rgba(197, 31, 80, 0.4) 100%)',
            }}
            className="glass-panel-3d absolute inset-x-0 bottom-0 z-20 flex h-[64%] flex-col items-center justify-end overflow-hidden rounded-b-3xl rounded-t-2xl px-6 pb-5 shadow-[0_-12px_32px_rgba(4,7,18,0.65),0_26px_60px_-14px_rgba(3,6,16,0.92)] sm:pb-6"
          >
            {/* Pocket top subtle specular edge line */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent_5%,rgba(54,155,255,0.6)_28%,rgba(245,247,255,0.45)_50%,rgba(197,31,80,0.6)_74%,transparent_95%)]"
            />

            {/* Traveling diagonal light reflection sweep on activation / hover */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-[linear-gradient(90deg,transparent,rgba(245,247,255,0.22),transparent)] ${
                isActivating
                  ? 'envelope-sweep-active'
                  : 'opacity-0 transition-opacity duration-300 group-hover:opacity-40'
              }`}
            />

            {/* Center interactive callout placed cleanly below the top flap point */}
            <div className="relative z-10 flex flex-col items-center text-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#F5F7FF]/22 bg-[#070B18]/80 px-4 py-2 font-mono text-xs font-medium text-[#F5F7FF] shadow-[0_0_24px_rgba(54,155,255,0.22)] backdrop-blur-md transition-[border-color,box-shadow,transform] duration-200 group-hover:border-[#369BFF]/75 group-hover:shadow-[0_0_28px_rgba(54,155,255,0.38)]">
                <FolderOpen className="h-4 w-4 text-[#369BFF]" aria-hidden="true" />
                <span>{isActivating ? 'Opening folder...' : 'Open the envelope'}</span>
              </div>
              <p className="mt-2 font-mono text-[11px] tracking-wide text-[#F5F7FF]/65">
                5 projects · click to unpack
              </p>
            </div>
          </div>

          {/* Rotating 3D translucent top flap ending cleanly above the callout pill */}
          <motion.div
            aria-hidden="true"
            initial={false}
            animate={
              shouldReduceMotion
                ? { rotateX: flapOpen ? -160 : 0, opacity: flapOpen ? 0 : 1 }
                : { rotateX: flapOpen ? -165 : 0, opacity: flapOpen ? 0.25 : 1 }
            }
            transition={{ duration: shouldReduceMotion ? 0 : 0.34, ease: [0.22, 1, 0.36, 1] }}
            style={{
              transformOrigin: 'top center',
              transformStyle: 'preserve-3d',
              clipPath: 'polygon(0 0, 100% 0, 52% 96%, 48% 96%)',
            }}
            className="pointer-events-none absolute inset-x-0 top-0 z-30 h-[40%] rounded-t-3xl border-t border-[#F5F7FF]/30 bg-[linear-gradient(165deg,rgba(32,48,88,0.68)_0%,rgba(12,18,38,0.52)_72%,rgba(54,155,255,0.16)_100%)] backdrop-blur-md shadow-[0_14px_30px_rgba(3,6,16,0.55)]"
          >
            {/* Subtle luminous bevel edges along the triangular flap */}
            <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(54,155,255,0.24)_0%,transparent_48%,rgba(197,31,80,0.22)_100%)]" />
          </motion.div>
        </div>
      </motion.button>
    </div>
  )
}
