import { useEffect, useRef, useState } from 'react'
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'
import { ArrowDown, ArrowUpRight, FileText, Mail, MapPin } from 'lucide-react'
import { getEmail, identity, links } from '../data/site.js'

function readHeroCameraMode() {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return { isDesktop: false, reducedMotion: false }
  }
  return {
    isDesktop: window.matchMedia('(min-width: 768px)').matches,
    reducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  }
}

/**
 * Left hero column rendering identity details, CTAs, and social links
 * inside the shared Hero-to-About sticky showcase, pulling back into 3D space on scroll.
 */
export function Hero() {
  const shouldReduceMotion = useReducedMotion()
  const sectionRef = useRef(null)
  const depthLayerRef = useRef(null)
  const [cameraMode, setCameraMode] = useState(readHeroCameraMode)
  const firstName = identity.name.trim().split(/\s+/)[0]
  const canContact = Boolean(getEmail())

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return undefined
    }
    const mdQuery = window.matchMedia('(min-width: 768px)')
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setCameraMode(readHeroCameraMode())
    mdQuery.addEventListener('change', sync)
    motionQuery.addEventListener('change', sync)
    return () => {
      mdQuery.removeEventListener('change', sync)
      motionQuery.removeEventListener('change', sync)
    }
  }, [])

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })

  const smoothHeroExit = useSpring(scrollYProgress, {
    stiffness: 135,
    damping: 25,
    mass: 0.42,
  })

  const isDesktopCamera = cameraMode.isDesktop && !cameraMode.reducedMotion && !shouldReduceMotion
  const isMobileCamera = !cameraMode.isDesktop && !cameraMode.reducedMotion && !shouldReduceMotion

  const exitScale = useTransform(
    smoothHeroExit,
    [0, 0.14, 0.92],
    isDesktopCamera ? [1, 1, 0.62] : [1, 1, 0.92],
  )
  const exitY = useTransform(
    smoothHeroExit,
    [0, 0.14, 0.92],
    isDesktopCamera ? [0, 0, -96] : [0, 0, -24],
  )
  const exitRotateX = useTransform(
    smoothHeroExit,
    [0, 0.14, 0.92],
    isDesktopCamera ? [0, 0, 15] : [0, 0, 0],
  )
  const exitRotateY = useTransform(
    smoothHeroExit,
    [0, 0.14, 0.92],
    isDesktopCamera ? [0, 0, -9] : [0, 0, 0],
  )
  const exitOpacity = useTransform(
    smoothHeroExit,
    [0, 0.16, 0.92],
    isDesktopCamera ? [1, 1, 0.08] : [1, 1, 0.45],
  )

  useMotionValueEvent(smoothHeroExit, 'change', (latest) => {
    const el = depthLayerRef.current
    if (!el) return
    if (!isDesktopCamera || latest <= 0.16) {
      if (el.style.filter) el.style.filter = 'none'
      return
    }
    const t = Math.min(1, (latest - 0.16) / 0.76)
    const blurPx = 7.5 * t * t
    el.style.filter = blurPx > 0.15 ? `blur(${blurPx.toFixed(2)}px)` : 'none'
  })

  const handleContactClick = () => {
    const email = getEmail()
    if (email) {
      window.location.href = `mailto:${email}`
    }
  }

  const textContainerVariants = {
    hidden: shouldReduceMotion ? { scale: 1 } : { scale: 0.975 },
    visible: {
      scale: 1,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.65,
        ease: [0.22, 1, 0.36, 1],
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

  const socialLinks = [
    { label: 'GitHub', href: links.github },
    { label: 'LinkedIn', href: links.linkedin },
  ].filter((item) => Boolean(item.href))

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="order-2 flex min-w-0 flex-col justify-center pt-4 pb-12 [perspective:1400px] sm:pt-6 sm:pb-14 md:order-none md:col-start-1 md:row-start-1 md:min-h-screen md:pt-20 md:pb-16"
    >
      <motion.div
        ref={depthLayerRef}
        style={
          isDesktopCamera || isMobileCamera
            ? {
                scale: exitScale,
                y: exitY,
                rotateX: exitRotateX,
                rotateY: exitRotateY,
                opacity: exitOpacity,
              }
            : undefined
        }
        className="origin-center will-change-transform"
      >
      <motion.div
        variants={textContainerVariants}
        initial={shouldReduceMotion ? false : 'hidden'}
        animate="visible"
        className="flex min-w-0 flex-col items-start text-left"
      >
        <motion.p
          variants={textItemVariants}
          className="inline-flex items-center gap-2 font-mono text-xs tracking-widest uppercase text-[#F5F7FF]/75"
        >
          <MapPin className="h-3.5 w-3.5 text-[#369BFF]" aria-hidden="true" />
          <span>{identity.location}</span>
        </motion.p>

        <motion.p
          variants={textItemVariants}
          className="mt-4 font-hand text-2xl font-medium text-[#369BFF] sm:text-3xl"
        >
          Hi, I&apos;m {firstName}
        </motion.p>

        <motion.h1
          variants={textItemVariants}
          className="mt-1 max-w-full break-words font-heading text-[clamp(2rem,3.65vw,3.35rem)] leading-[1.06] font-bold tracking-tight text-[#F5F7FF]"
        >
          {identity.name}
        </motion.h1>

        <motion.p
          variants={textItemVariants}
          className="mt-2 font-heading text-xl font-medium text-[#F5F7FF]/80 sm:text-2xl"
        >
          {identity.title}
        </motion.p>

        <motion.p
          variants={textItemVariants}
          className="mt-4 max-w-lg break-words text-[clamp(1rem,2.2vw,1.125rem)] leading-relaxed text-[#F5F7FF]/90 sm:mt-5"
        >
          {identity.tagline}
        </motion.p>

        <motion.p
          variants={textItemVariants}
          className="mt-2 font-mono text-xs tracking-wider text-[#369BFF]/90 sm:text-sm"
        >
          {`// ${identity.motto}`}
        </motion.p>

        <motion.div
          variants={textItemVariants}
          className="mt-6 flex flex-wrap items-center gap-3.5 sm:mt-8"
        >
          {canContact && (
            <button
              type="button"
              data-magnetic="true"
              onClick={handleContactClick}
              className="inline-flex min-h-[44px] min-w-[44px] items-center gap-2 rounded border border-[#369BFF] bg-[#369BFF] px-5 py-2.5 font-mono text-xs font-medium tracking-wide text-[#070B18] shadow-[0_0_24px_rgba(54,155,255,0.28)] transition-[opacity,box-shadow] duration-150 hover:opacity-95 hover:shadow-[0_0_32px_rgba(54,155,255,0.42)]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Contact</span>
            </button>
          )}

          <a
            href="#projects"
            data-magnetic="true"
            className="inline-flex min-h-[44px] min-w-[44px] items-center gap-2 rounded border border-[#F5F7FF]/22 bg-[#101A32]/75 px-5 py-2.5 font-mono text-xs font-medium tracking-wide text-[#F5F7FF] backdrop-blur-sm transition-colors duration-150 hover:border-[#369BFF] hover:text-[#369BFF]"
          >
            <span>View Projects</span>
            <ArrowDown className="h-4 w-4" aria-hidden="true" />
          </a>

          {links.resume && (
            <a
              href={links.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] min-w-[44px] items-center gap-2 rounded border border-[#F5F7FF]/22 bg-[#101A32]/75 px-5 py-2.5 font-mono text-xs font-medium tracking-wide text-[#F5F7FF] backdrop-blur-sm transition-colors duration-150 hover:border-[#369BFF] hover:text-[#369BFF]"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              <span>Resume</span>
            </a>
          )}
        </motion.div>

        {socialLinks.length > 0 && (
          <motion.div
            variants={textItemVariants}
            className="mt-5 flex flex-wrap items-center gap-5"
          >
            {socialLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${item.label} profile (opens in a new tab)`}
                className="inline-flex min-h-[44px] min-w-[44px] items-center gap-1.5 font-mono text-xs text-[#F5F7FF]/75 underline decoration-[#F5F7FF]/25 underline-offset-4 transition-colors duration-150 hover:text-[#369BFF] hover:decoration-[#369BFF]"
              >
                <span>{item.label}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ))}
          </motion.div>
        )}
      </motion.div>
      </motion.div>
    </section>
  )
}
