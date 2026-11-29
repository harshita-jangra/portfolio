import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, FileText, Mail, MapPin } from 'lucide-react'
import { PortraitFrame } from '../components/PortraitFrame.jsx'
import { Section } from '../components/Section.jsx'
import { HeroVisual } from '../components/three/HeroVisual.jsx'
import { getEmail, identity, links } from '../data/site.js'

/**
 * Hero section displaying identity details from site data, CTAs, social links,
 * and the blueprint-framed portrait with a reserved space for a future 3D backdrop.
 */
export function Hero() {
  const shouldReduceMotion = useReducedMotion()
  const firstName = identity.name.trim().split(/\s+/)[0]
  const canContact = Boolean(getEmail())

  const handleContactClick = () => {
    const email = getEmail()
    if (email) {
      window.location.href = `mailto:${email}`
    }
  }

  const textContainerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.08,
      },
    },
  }

  const textItemVariants = shouldReduceMotion
    ? {
        hidden: { opacity: 1, y: 0 },
        visible: { opacity: 1, y: 0, transition: { duration: 0 } },
      }
    : {
        hidden: { opacity: 1, y: 10 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.45, ease: 'easeOut' },
        },
      }

  const photoTransition = shouldReduceMotion
    ? { duration: 0 }
    : { duration: 0.55, ease: 'easeOut' }

  const socialLinks = [
    { label: 'GitHub', href: links.github },
    { label: 'LinkedIn', href: links.linkedin },
  ].filter((item) => Boolean(item.href))

  return (
    <Section id="hero" className="py-12 sm:py-16 lg:py-24">
      <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-8">
        {/* Photo column: first on mobile, right on desktop; includes 3D visual behind portrait */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 1, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={photoTransition}
          className="order-1 relative flex min-w-0 items-center justify-center overflow-hidden p-3 md:order-2 md:col-span-5 md:p-6"
        >
          {/* Lightweight 3D node-graph centerpiece (with SVG fallback) behind the portrait */}
          <HeroVisual />
          <div className="relative z-10 w-full">
            <PortraitFrame />
          </div>
        </motion.div>

        {/* Text column: centred on mobile, left-aligned on desktop */}
        <motion.div
          variants={textContainerVariants}
          initial={shouldReduceMotion ? false : 'hidden'}
          animate="visible"
          className="order-2 flex min-w-0 flex-col items-center text-center md:order-1 md:col-span-7 md:items-start md:text-left"
        >
          <motion.p
            variants={textItemVariants}
            className="inline-flex items-center gap-1.5 font-mono text-xs tracking-widest uppercase text-muted"
          >
            <MapPin className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            <span>{identity.location}</span>
          </motion.p>

          <motion.p
            variants={textItemVariants}
            className="mt-4 font-hand text-2xl font-medium text-accent sm:text-3xl"
          >
            Hi, I&apos;m {firstName}
          </motion.p>

          <motion.h1
            variants={textItemVariants}
            className="mt-1 max-w-full break-words font-heading text-[clamp(2rem,7vw,3.75rem)] leading-[1.1] font-bold tracking-tight text-text"
          >
            {identity.name}
          </motion.h1>

          <motion.p
            variants={textItemVariants}
            className="mt-2 font-heading text-xl font-medium text-muted sm:text-2xl"
          >
            {identity.title}
          </motion.p>

          <motion.p
            variants={textItemVariants}
            className="mt-4 max-w-xl break-words text-[clamp(1rem,2.5vw,1.125rem)] leading-relaxed text-text"
          >
            {identity.tagline}
          </motion.p>

          <motion.p
            variants={textItemVariants}
            className="mt-2 font-mono text-xs tracking-wider text-muted"
          >
            {`// ${identity.motto}`}
          </motion.p>

          <motion.div
            variants={textItemVariants}
            className="mt-7 flex flex-wrap items-center justify-center gap-3 md:justify-start"
          >
            {canContact && (
              <button
                type="button"
                onClick={handleContactClick}
                className="inline-flex min-h-[44px] min-w-[44px] items-center gap-2 rounded border border-accent bg-accent px-5 py-2.5 font-mono text-xs font-medium tracking-wide text-bg transition-opacity duration-150 hover:opacity-90"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Contact</span>
              </button>
            )}

            <a
              href="#projects"
              className="inline-flex min-h-[44px] min-w-[44px] items-center gap-2 rounded border border-border-ui bg-panel/60 px-5 py-2.5 font-mono text-xs font-medium tracking-wide text-text transition-colors duration-150 hover:border-accent hover:text-accent"
            >
              <span>View Projects</span>
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>

            {links.resume && (
              <a
                href={links.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] min-w-[44px] items-center gap-2 rounded border border-border-ui bg-panel/60 px-5 py-2.5 font-mono text-xs font-medium tracking-wide text-text transition-colors duration-150 hover:border-accent hover:text-accent"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                <span>Resume</span>
              </a>
            )}
          </motion.div>

          {socialLinks.length > 0 && (
            <motion.div
              variants={textItemVariants}
              className="mt-4 flex flex-wrap items-center justify-center gap-3 md:justify-start"
            >
              {socialLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${item.label} profile (opens in a new tab)`}
                  className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center px-2 font-mono text-xs text-muted underline decoration-border underline-offset-4 transition-colors duration-150 hover:text-accent hover:decoration-accent"
                >
                  {item.label}
                </a>
              ))}
            </motion.div>
          )}
        </motion.div>
      </div>
    </Section>
  )
}
