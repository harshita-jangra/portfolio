import { useRef } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { CinematicCameraStage } from '../components/CinematicCameraStage.jsx'
import { EducationCard } from '../components/EducationCard.jsx'
import { education, goals, identity, interests, learning } from '../data/site.js'

/**
 * Cinematic About section scrolling in the left column alongside the sticky portrait,
 * preserving intro copy, learning chips, open-to tags, goals, education, and interests.
 */
export function About() {
  const shouldReduceMotion = useReducedMotion()
  const sectionRef = useRef(null)

  const getMotionProps = (delay = 0) =>
    shouldReduceMotion
      ? {
          initial: false,
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0 },
        }
      : {
          initial: { opacity: 0, y: 14 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.15 },
          transition: { duration: 0.45, delay, ease: 'easeOut' },
        }

  const openToItems = [
    ...(Array.isArray(goals?.openTo) ? goals.openTo : []),
    ...(goals?.interest ? [goals.interest] : []),
  ]

  const directionItems = [
    goals?.shortTerm ? { label: 'Short term', value: goals.shortTerm, accent: 'blue' } : null,
    goals?.longTerm ? { label: 'Long term', value: goals.longTerm, accent: 'crimson' } : null,
  ].filter(Boolean)

  return (
    <section
      id="about"
      ref={sectionRef}
      className="order-3 min-w-0 scroll-mt-24 pt-10 pb-16 sm:pt-14 sm:pb-20 md:order-none md:col-start-1 md:row-start-2 md:py-20 lg:py-24"
    >
      <CinematicCameraStage targetRef={sectionRef} preset="about">
        <div className="mb-8 border-b border-[#F5F7FF]/12 pb-4">
          <p className="font-mono text-xs uppercase tracking-widest text-[#369BFF]">01</p>
          <h2 className="mt-1 font-heading text-[clamp(1.65rem,4vw,2.15rem)] font-bold tracking-tight text-[#F5F7FF] [text-shadow:0_0_24px_rgba(54,155,255,0.38)]">
            About
          </h2>
        </div>

        <div className="min-w-0 space-y-8 break-words">
        {identity.intro && (
          <motion.p
            {...getMotionProps(0)}
            className="max-w-prose text-base leading-relaxed text-[#F5F7FF]/90 sm:text-lg"
          >
            {identity.intro}
          </motion.p>
        )}

        {Array.isArray(learning) && learning.length > 0 && (
          <motion.div {...getMotionProps(0.05)}>
            <h3 className="font-mono text-xs uppercase tracking-widest text-[#369BFF] [text-shadow:0_0_16px_rgba(54,155,255,0.3)]">
              What I&apos;m learning
            </h3>
            <ul className="mt-3 flex flex-wrap gap-2.5">
              {learning.map((topic) => (
                <li
                  key={topic}
                  className="rounded-full border border-[#F5F7FF]/14 bg-[#101A32]/65 px-3.5 py-1.5 font-mono text-xs text-[#F5F7FF] backdrop-blur-sm transition-[border-color,background-color,box-shadow] duration-200 hover:border-[#369BFF]/70 hover:bg-[#369BFF]/14 hover:shadow-[0_0_18px_rgba(54,155,255,0.22)]"
                >
                  {topic}
                </li>
              ))}
            </ul>
          </motion.div>
        )}

        {openToItems.length > 0 && (
          <motion.div {...getMotionProps(0.1)}>
            <h3 className="font-mono text-xs uppercase tracking-widest text-[#369BFF] [text-shadow:0_0_16px_rgba(54,155,255,0.3)]">
              Open to
            </h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {openToItems.map((item) => (
                <li
                  key={item}
                  className="rounded-md border border-[#F5F7FF]/12 bg-[#070B18]/75 px-3 py-1 font-mono text-xs text-[#F5F7FF]/80 backdrop-blur-sm transition-colors duration-200 hover:border-[#F5F7FF]/30 hover:text-[#F5F7FF]"
                >
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        )}

        {directionItems.length > 0 && (
          <motion.div {...getMotionProps(0.15)}>
            <h3 className="font-mono text-xs uppercase tracking-widest text-[#369BFF] [text-shadow:0_0_16px_rgba(54,155,255,0.3)]">
              Where this is going
            </h3>
            <dl className="mt-3 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {directionItems.map((item) => {
                const isCrimson = item.accent === 'crimson'
                return (
                  <div
                    key={item.label}
                    className={`relative overflow-hidden rounded-xl border bg-[#101A32]/55 px-4 py-3.5 backdrop-blur-md transition-[border-color,box-shadow,transform] duration-200 motion-reduce:transition-none ${
                      isCrimson
                        ? 'border-[#C51F50]/30 shadow-[0_0_24px_rgba(197,31,80,0.08)] hover:border-[#C51F50]/65 hover:shadow-[0_0_28px_rgba(197,31,80,0.18)]'
                        : 'border-[#369BFF]/30 shadow-[0_0_24px_rgba(54,155,255,0.08)] hover:border-[#369BFF]/65 hover:shadow-[0_0_28px_rgba(54,155,255,0.18)]'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute -top-6 -right-6 h-16 w-16 rounded-full blur-xl ${
                        isCrimson ? 'bg-[#C51F50]/25' : 'bg-[#369BFF]/25'
                      }`}
                    />
                    <dt className="relative font-mono text-[11px] uppercase tracking-wider text-[#F5F7FF]/65">
                      {item.label}
                    </dt>
                    <dd className="relative mt-1 text-sm font-medium text-[#F5F7FF]">
                      {item.value}
                    </dd>
                  </div>
                )
              })}
            </dl>
          </motion.div>
        )}

        <motion.div {...getMotionProps(0.2)}>
          <EducationCard education={education} />
        </motion.div>

        {Array.isArray(interests) && interests.length > 0 && (
          <motion.div {...getMotionProps(0.24)} className="flex items-center gap-2.5 pt-1">
            <svg
              viewBox="0 0 36 20"
              fill="none"
              aria-hidden="true"
              className="h-5 w-9 shrink-0 text-[#369BFF]"
            >
              <path
                d="M2 15C10 15 16 7 29 9"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
              <path
                d="M25 5.5L30.5 9.2L25.2 13"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <p className="font-hand text-xl text-[#F5F7FF]/80">
              Also: {interests.join(', ')}
            </p>
          </motion.div>
        )}
        </div>
      </CinematicCameraStage>
    </section>
  )
}
