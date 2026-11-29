import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Cpu } from 'lucide-react'
import { Section, SectionHeading } from '../components/Section.jsx'
import { skillGroups } from '../data/skills.js'

/**
 * Circuit-board Skills section driven entirely by skillGroups data.
 * Renders horizontal PCB traces on desktop, vertical traces on mobile,
 * and a shared detail panel announcing selected skill metadata.
 */
export function Skills() {
  const shouldReduceMotion = useReducedMotion()
  const [selectedKey, setSelectedKey] = useState(null)

  const selectedItem = (() => {
    if (!selectedKey) return null
    for (const group of skillGroups) {
      for (const skill of group.skills) {
        if (`${group.category}::${skill.name}` === selectedKey) {
          return { ...skill, category: group.category }
        }
      }
    }
    return null
  })()

  const handleToggle = (key) => {
    setSelectedKey((prev) => (prev === key ? null : key))
  }

  const tracePathTransition = shouldReduceMotion
    ? { duration: 0 }
    : { duration: 0.65, ease: 'easeOut' }

  const listVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.04,
      },
    },
  }

  const nodeVariants = shouldReduceMotion
    ? {
        hidden: { opacity: 1 },
        visible: { opacity: 1, transition: { duration: 0 } },
      }
    : {
        hidden: { opacity: 0 },
        visible: {
          opacity: 1,
          transition: { duration: 0.35, ease: 'easeOut' },
        },
      }

  return (
    <Section id="skills">
      <SectionHeading order={2} title="Skills" />

      {/* Shared detail panel */}
      <div
        aria-live="polite"
        className="relative mb-10 rounded-xl border border-border bg-panel/50 p-5 sm:p-6"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-1.5 -left-1.5 h-3 w-3 border-t-2 border-l-2 border-accent"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-1.5 -right-1.5 h-3 w-3 border-t-2 border-r-2 border-accent"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-1.5 -left-1.5 h-3 w-3 border-b-2 border-l-2 border-accent"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-1.5 -right-1.5 h-3 w-3 border-b-2 border-r-2 border-accent"
        />

        {selectedItem ? (
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-accent">
                {selectedItem.category}
              </p>
              <h3 className="mt-1 font-heading text-xl font-bold text-text">
                {selectedItem.name}
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <p className="font-mono text-xs text-muted">
                Level: <span className="text-text">{selectedItem.level}</span>
              </p>

              {Array.isArray(selectedItem.usedIn) && selectedItem.usedIn.length > 0 && (
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs text-muted">Used in:</span>
                  <ul className="flex flex-wrap gap-1.5">
                    {selectedItem.usedIn.map((projectName) => (
                      <li
                        key={projectName}
                        className="rounded border border-accent/40 bg-bg/70 px-2.5 py-0.5 font-mono text-xs text-accent"
                      >
                        {projectName}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-2.5 text-muted">
            <Cpu className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
            <p className="font-mono text-xs sm:text-sm">
              Select a skill to see where it was used.
            </p>
          </div>
        )}
      </div>

      {/* Circuit traces: one trace row per skill group */}
      <div className="space-y-8">
        {skillGroups.map((group) => (
          <div
            key={group.category}
            className="relative flex flex-col gap-4 md:flex-row md:items-start md:gap-0"
          >
            {/* Group label chip */}
            <div className="flex min-w-0 shrink-0 items-center md:w-52">
              <span className="inline-flex max-w-full flex-wrap items-center gap-2 rounded border border-accent/40 bg-panel/60 px-3 py-1.5 font-mono text-xs uppercase tracking-wider text-accent">
                <span aria-hidden="true" className="h-2 w-2 rounded-full bg-accent" />
                {group.category}
              </span>

              {/* Desktop horizontal SVG trace lead with right-angle bend and solder pad */}
              <svg
                viewBox="0 0 64 24"
                fill="none"
                aria-hidden="true"
                className="hidden h-6 flex-1 text-border md:block"
                preserveAspectRatio="none"
              >
                <motion.path
                  d="M 0 12 L 24 12 L 32 6 L 64 6"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  initial={shouldReduceMotion ? false : { pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={tracePathTransition}
                />
                <circle cx="32" cy="6" r="2.5" className="fill-accent" />
              </svg>
            </div>

            {/* Mobile vertical SVG trace + stacked nodes; Desktop horizontal bus + wrapped nodes */}
            <div className="relative min-w-0 flex-1 pl-6 md:pl-0">
              {/* Mobile vertical PCB trace */}
              <svg
                viewBox="0 0 24 120"
                fill="none"
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-2 h-full w-4 text-border md:hidden"
                preserveAspectRatio="none"
              >
                <motion.path
                  d="M 6 0 L 6 108 L 18 118"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  initial={shouldReduceMotion ? false : { pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={tracePathTransition}
                />
                <circle cx="6" cy="12" r="2.5" className="fill-accent" />
              </svg>

              {/* Desktop horizontal trace line running behind the node row */}
              <svg
                viewBox="0 0 400 12"
                fill="none"
                aria-hidden="true"
                className="pointer-events-none absolute top-3.5 right-0 left-0 hidden h-3 w-full text-border md:block"
                preserveAspectRatio="none"
              >
                <motion.path
                  d="M 0 6 L 388 6 L 398 11"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  initial={shouldReduceMotion ? false : { pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={tracePathTransition}
                />
              </svg>

              <motion.ul
                aria-label={group.category}
                variants={listVariants}
                initial={shouldReduceMotion ? false : 'hidden'}
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                className="relative z-10 flex flex-col gap-2.5 md:flex-row md:flex-wrap md:gap-3"
              >
                {group.skills.map((skill) => {
                  const key = `${group.category}::${skill.name}`
                  const isSelected = selectedKey === key

                  return (
                    <motion.li key={key} variants={nodeVariants} className="relative flex items-center">
                      {/* Mobile horizontal branch stub from vertical trace to node */}
                      <span
                        aria-hidden="true"
                        className="absolute -left-3 h-px w-3 bg-border md:hidden"
                      />

                      <button
                        type="button"
                        onClick={() => handleToggle(key)}
                        aria-pressed={isSelected}
                        className={`skill-node inline-flex min-h-[44px] min-w-[44px] items-center gap-2 rounded border px-3.5 py-2 font-mono text-xs transition-colors duration-150 sm:text-sm ${
                          isSelected
                            ? 'border-accent bg-panel/75 text-accent shadow-[0_0_16px_var(--accent-glow)]'
                            : 'border-border-ui bg-bg text-text'
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className={`h-2 w-2 shrink-0 rounded-full border ${
                            isSelected
                              ? 'border-accent bg-accent'
                              : 'border-muted bg-panel'
                          }`}
                        />
                        <span>{skill.name}</span>
                      </button>
                    </motion.li>
                  )
                })}
              </motion.ul>
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}
