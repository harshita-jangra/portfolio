import { useEffect, useId, useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Copy,
  Loader2,
  Mail,
  MapPin,
} from 'lucide-react'
import { CinematicCameraStage } from '../components/CinematicCameraStage.jsx'
import { getEmail, identity, links } from '../data/site.js'
import { audioManager } from '../utils/audioManager.js'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function readDesktopViewport() {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false
  return window.matchMedia('(min-width: 768px)').matches
}

function GitHubGlyph({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function LinkedInGlyph({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6ZM6 9H2v12h4V9ZM4 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function FloatingField({
  id,
  name,
  label,
  type = 'text',
  value,
  onChange,
  error,
  multiline = false,
  disabled = false,
}) {
  const errorId = `${id}-error`
  const baseClass =
    'peer w-full rounded-xl border bg-[#070B18]/70 px-4 pt-6 pb-2.5 text-sm text-[#F5F7FF] placeholder-transparent outline-none backdrop-blur-md transition-[border-color,box-shadow,background-color] duration-200 focus:bg-[#070B18]/90 disabled:opacity-60'
  const stateClass = error
    ? 'border-[#EC4899]/75 shadow-[0_0_18px_rgba(236,72,153,0.18)] focus:border-[#EC4899]'
    : 'border-[#F5F7FF]/14 focus:border-[#369BFF]/75 focus:shadow-[0_0_22px_rgba(54,155,255,0.2)]'

  return (
    <div className="relative">
      {multiline ? (
        <textarea
          id={id}
          name={name}
          rows={4}
          value={value}
          onChange={onChange}
          placeholder={label}
          disabled={disabled}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          className={`${baseClass} ${stateClass} min-h-[124px] resize-y`}
        />
      ) : (
        <input
          id={id}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={label}
          disabled={disabled}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          className={`${baseClass} ${stateClass}`}
        />
      )}

      <label
        htmlFor={id}
        className="pointer-events-none absolute top-2 left-4 font-mono text-[10px] tracking-wider uppercase text-[#369BFF] transition-all duration-150 peer-placeholder-shown:top-4 peer-placeholder-shown:font-body peer-placeholder-shown:text-sm peer-placeholder-shown:normal-case peer-placeholder-shown:tracking-normal peer-placeholder-shown:text-[#F5F7FF]/55 peer-focus:top-2 peer-focus:font-mono peer-focus:text-[10px] peer-focus:uppercase peer-focus:tracking-wider peer-focus:text-[#369BFF]"
      >
        {label}
      </label>

      {error && (
        <p id={errorId} role="alert" className="mt-1.5 font-mono text-[11px] text-[#EC4899]">
          {error}
        </p>
      )}
    </div>
  )
}

/**
 * Futuristic holographic communication hub preserving exact project contact details,
 * scraper-safe runtime mailto composition, validation, floating glass nodes, and social cards.
 */
export function Contact() {
  const shouldReduceMotion = useReducedMotion()
  const sectionRef = useRef(null)
  const formUid = useId()
  const timerRef = useRef(null)
  const [isDesktop, setIsDesktop] = useState(readDesktopViewport)

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return undefined
    }
    const mdQuery = window.matchMedia('(min-width: 768px)')
    const sync = () => setIsDesktop(mdQuery.matches)
    mdQuery.addEventListener('change', sync)
    return () => mdQuery.removeEventListener('change', sync)
  }, [])

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 130,
    damping: 24,
    mass: 0.42,
  })

  const leftEnterX = useTransform(smoothProgress, [0, 0.24], isDesktop ? [-78, 0] : [0, 0])
  const leftEnterRotateY = useTransform(smoothProgress, [0, 0.24], isDesktop ? [16, 0] : [0, 0])
  const rightEnterX = useTransform(smoothProgress, [0, 0.24], isDesktop ? [78, 0] : [0, 0])
  const rightEnterRotateY = useTransform(smoothProgress, [0, 0.24], isDesktop ? [-16, 0] : [0, 0])
  const rightEnterScale = useTransform(smoothProgress, [0, 0.24], isDesktop ? [0.84, 1] : [0.94, 1])
  const horizonWaveScale = useTransform(smoothProgress, [0, 0.22], [0.68, 1.18])
  const horizonWaveOpacity = useTransform(smoothProgress, [0, 0.14, 0.26], [0, 0.72, 0.14])

  const resolvedEmail = getEmail()
  const [formValues, setFormValues] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // 'idle' | 'preparing' | 'launched'
  const [cameraImpactKey, setCameraImpactKey] = useState(0)
  const [mailtoHref, setMailtoHref] = useState('')
  const [copiedState, setCopiedState] = useState(null) // 'email' | 'draft' | null

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current)
    }
  }, [])

  const handleSectionPointerMove = (event) => {
    if (shouldReduceMotion || event.pointerType !== 'mouse') return
    const el = sectionRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    if (!rect.width || !rect.height) return
    el.style.setProperty('--cx', `${(((event.clientX - rect.left) / rect.width) * 100).toFixed(1)}%`)
    el.style.setProperty('--cy', `${(((event.clientY - rect.top) / rect.height) * 100).toFixed(1)}%`)
  }

  const handleChange = (field) => (event) => {
    const nextValue = event.target.value
    setFormValues((prev) => ({ ...prev, [field]: nextValue }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }))
    }
  }

  const validateForm = () => {
    const nextErrors = {}
    if (!formValues.name.trim()) nextErrors.name = 'Please enter your name.'
    if (!formValues.email.trim()) {
      nextErrors.email = 'Please enter your email address.'
    } else if (!EMAIL_PATTERN.test(formValues.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.'
    }
    if (!formValues.subject.trim()) nextErrors.subject = 'Please enter a subject.'
    if (formValues.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message (at least 10 characters).'
    }
    return nextErrors
  }

  const buildMailtoLink = () => {
    if (!resolvedEmail) return ''
    const bodyText = [
      `Hi ${identity.name.split(' ')[0]},`,
      '',
      formValues.message.trim(),
      '',
      `From: ${formValues.name.trim()} (${formValues.email.trim()})`,
    ].join('\n')

    return `mailto:${resolvedEmail}?subject=${encodeURIComponent(
      formValues.subject.trim(),
    )}&body=${encodeURIComponent(bodyText)}`
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (status === 'preparing') return

    const nextErrors = validateForm()
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }

    const href = buildMailtoLink()
    setMailtoHref(href)
    setStatus('preparing')
    setCameraImpactKey((prev) => prev + 1)

    const delay = shouldReduceMotion ? 0 : 280
    timerRef.current = window.setTimeout(() => {
      if (href) {
        window.location.href = href
      }
      void audioManager.play('modalOpen')
      setStatus('launched')
    }, delay)
  }

  const handleCopy = async (text, kind) => {
    if (!text || typeof navigator === 'undefined' || !navigator.clipboard) return
    try {
      await navigator.clipboard.writeText(text)
      setCopiedState(kind)
      window.setTimeout(() => setCopiedState(null), 2000)
    } catch {
      // Ignore clipboard permission errors cleanly
    }
  }

  const handleReset = () => {
    setFormValues({ name: '', email: '', subject: '', message: '' })
    setErrors({})
    setStatus('idle')
    setMailtoHref('')
  }

  const formatDisplayUrl = (url) => {
    try {
      const parsed = new URL(url)
      return `${parsed.host.replace(/^www\./, '')}${parsed.pathname.replace(/\/$/, '')}`
    } catch {
      return url
    }
  }

  const contactCards = [
    resolvedEmail
      ? {
          id: 'email',
          label: 'Email',
          value: resolvedEmail,
          href: `mailto:${resolvedEmail}`,
          external: false,
          Icon: Mail,
          accentHex: '#369BFF',
        }
      : null,
    links.github
      ? {
          id: 'github',
          label: 'GitHub',
          value: formatDisplayUrl(links.github),
          href: links.github,
          external: true,
          Icon: GitHubGlyph,
          accentHex: '#A78BFA',
        }
      : null,
    links.linkedin
      ? {
          id: 'linkedin',
          label: 'LinkedIn',
          value: formatDisplayUrl(links.linkedin),
          href: links.linkedin,
          external: true,
          Icon: LinkedInGlyph,
          accentHex: '#EC4899',
        }
      : null,
  ].filter(Boolean)

  return (
    <section
      id="contact"
      ref={sectionRef}
      onPointerMove={handleSectionPointerMove}
      className="relative overflow-x-clip scroll-mt-20 py-20 text-[#F5F7FF] sm:py-24 lg:py-28"
    >
      {/* Localized ambient halos + interactive cursor glow over continuous GlobalAtmosphere */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: [
              'radial-gradient(48% 44% at 18% 44%, rgba(54, 155, 255, 0.12) 0%, transparent 66%)',
              'radial-gradient(46% 46% at 84% 58%, rgba(167, 139, 250, 0.12) 0%, rgba(236, 72, 153, 0.07) 44%, transparent 68%)',
            ].join(', '),
          }}
        />
        <div
          className="hidden md:block absolute inset-0 transition-opacity duration-300"
          style={{
            background:
              'radial-gradient(420px circle at var(--cx, 65%) var(--cy, 45%), rgba(54, 155, 255, 0.1), rgba(167, 139, 250, 0.05) 45%, transparent 75%)',
          }}
        />
        <div className="skills-orb-a absolute -top-24 left-10 hidden h-80 w-80 rounded-full bg-[#369BFF]/14 blur-3xl md:block" />
        <div className="skills-orb-b absolute right-8 bottom-8 hidden h-96 w-96 rounded-full bg-[#EC4899]/12 blur-3xl md:block" />

        {/* Subtle glowing connection grid trace across center */}
        <svg
          viewBox="0 0 1200 600"
          fill="none"
          className="absolute inset-0 hidden h-full w-full opacity-35 lg:block"
          preserveAspectRatio="none"
        >
          <path
            d="M 120 180 C 360 180, 480 300, 680 280 S 980 180, 1120 220"
            stroke="rgba(54, 155, 255, 0.25)"
            strokeWidth="1"
            strokeDasharray="4 8"
          />
          <path
            d="M 80 420 C 340 410, 520 340, 740 370 S 1020 460, 1140 390"
            stroke="rgba(167, 139, 250, 0.22)"
            strokeWidth="1"
          />
        </svg>
      </div>

      <CinematicCameraStage targetRef={sectionRef} preset="contact" impactKey={cameraImpactKey}>
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 [perspective:1400px] sm:px-10 lg:px-14">
        {/* Scroll-driven holographic energy wave during Profiles -> Contact reveal */}
        {!shouldReduceMotion && isDesktop && (
          <motion.div
            aria-hidden="true"
            style={{ scale: horizonWaveScale, opacity: horizonWaveOpacity }}
            className="pointer-events-none absolute top-1/2 left-1/2 -z-10 hidden h-[420px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(54,155,255,0.28)_0%,rgba(167,139,250,0.22)_42%,rgba(236,72,153,0.16)_66%,transparent_80%)] blur-3xl will-change-transform md:block"
          />
        )}

        <div className="mb-10 sm:mb-12">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#369BFF]">
            06 — GET IN TOUCH
          </p>
          <div
            aria-hidden="true"
            className="mt-3 h-0.5 w-24 rounded-full bg-[linear-gradient(90deg,#369BFF_0%,#A78BFA_52%,#EC4899_100%)] shadow-[0_0_16px_rgba(54,155,255,0.45)]"
          />
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* LEFT SIDE — Personal Introduction & Contact Info Cards */}
          <motion.div
            style={
              shouldReduceMotion
                ? undefined
                : { x: leftEnterX, rotateY: leftEnterRotateY, transformStyle: 'preserve-3d' }
            }
            className="min-w-0 space-y-6 will-change-transform lg:col-span-5"
          >
            {/* Animated green availability badge */}
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#F5F7FF]/14 bg-[#101A32]/70 px-3.5 py-1.5 backdrop-blur-md">
              <span className="relative flex h-2.5 w-2.5">
                <span
                  aria-hidden="true"
                  className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75 motion-reduce:hidden"
                />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
              </span>
              <span className="font-mono text-xs tracking-wide text-[#F5F7FF]/90">
                Available for opportunities
              </span>
            </div>

            <div>
              <h2 className="font-heading text-[clamp(2rem,4.4vw,3.15rem)] leading-[1.08] font-bold tracking-tight text-[#F5F7FF]">
                Let&apos;s Build Something{' '}
                <span className="bg-[linear-gradient(90deg,#369BFF_0%,#A78BFA_55%,#EC4899_100%)] bg-clip-text text-transparent">
                  Amazing.
                </span>
              </h2>
              <p className="mt-4 max-w-prose text-sm leading-relaxed text-[#F5F7FF]/80 sm:text-base">
                Have an interesting idea, an opportunity, or just want to connect? I&apos;d love to
                hear from you. Let&apos;s turn ideas into something meaningful.
              </p>
              <p className="mt-2.5 font-mono text-xs text-[#369BFF]/90">
                Say hello — always open to thoughtful engineering conversations.
              </p>
            </div>

            {/* Compact location chip */}
            <div className="inline-flex items-center gap-2 font-mono text-xs text-[#F5F7FF]/75">
              <MapPin className="h-4 w-4 text-[#369BFF]" aria-hidden="true" />
              <span>{identity.location}</span>
            </div>

            {/* Compact Frosted Glass Contact Cards: Email, GitHub, LinkedIn */}
            <ul aria-label="Direct contact channels" className="grid grid-cols-1 gap-3 pt-1">
              {contactCards.map((card) => {
                const CardIcon = card.Icon
                return (
                  <li key={card.id} className="min-w-0">
                    <a
                      href={card.href}
                      target={card.external ? '_blank' : undefined}
                      rel={card.external ? 'noopener noreferrer' : undefined}
                      aria-label={
                        card.external
                          ? `Open ${card.label} profile (${card.value}) in a new tab`
                          : `Send email to ${card.value}`
                      }
                      className="glass-chip-3d group flex min-h-[64px] items-center justify-between gap-3 overflow-hidden rounded-2xl p-3.5 text-[#F5F7FF] transition-transform duration-200 hover:-translate-y-0.5"
                    >
                      <div className="flex min-w-0 items-center gap-3.5">
                        <span
                          style={{ color: card.accentHex }}
                          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#F5F7FF]/14 bg-[#070B18]/75 transition-[border-color,filter] duration-200 group-hover:border-[#369BFF]/55 group-hover:drop-shadow-[0_0_10px_rgba(54,155,255,0.55)]"
                        >
                          <CardIcon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <div className="min-w-0">
                          <span className="block font-mono text-[10px] uppercase tracking-widest text-[#F5F7FF]/60">
                            {card.label}
                          </span>
                          <span className="block truncate font-mono text-xs font-medium text-[#F5F7FF] sm:text-sm">
                            {card.value}
                          </span>
                        </div>
                      </div>

                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-[#369BFF] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                )
              })}
            </ul>
          </motion.div>

          {/* RIGHT SIDE — Holographic Glass Contact Form & Floating Communication Elements */}
          <motion.div
            style={
              shouldReduceMotion
                ? undefined
                : {
                    x: rightEnterX,
                    rotateY: rightEnterRotateY,
                    scale: rightEnterScale,
                    transformStyle: 'preserve-3d',
                  }
            }
            className="relative min-w-0 will-change-transform lg:col-span-7"
          >
            {/* Floating holographic satellite badges around panel on large desktop */}
            {resolvedEmail && (
              <a
                href={`mailto:${resolvedEmail}`}
                aria-label="Quick email link"
                className="contact-node-float-0 glass-chip-3d absolute -top-5 right-10 z-20 hidden h-11 w-11 items-center justify-center rounded-2xl border border-[#369BFF]/45 text-[#369BFF] shadow-[0_0_24px_rgba(54,155,255,0.28)] transition-colors hover:text-[#F5F7FF] lg:flex"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
            {links.github && (
              <a
                href={links.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open GitHub profile (opens in a new tab)"
                className="contact-node-float-1 glass-chip-3d absolute top-14 -right-4 z-20 hidden h-11 w-11 items-center justify-center rounded-2xl border border-[#A78BFA]/45 text-[#A78BFA] shadow-[0_0_24px_rgba(167,139,250,0.28)] transition-colors hover:text-[#F5F7FF] lg:flex"
              >
                <GitHubGlyph className="h-4 w-4" />
              </a>
            )}
            {links.linkedin && (
              <a
                href={links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open LinkedIn profile (opens in a new tab)"
                className="contact-node-float-2 glass-chip-3d absolute -bottom-5 right-14 z-20 hidden h-11 w-11 items-center justify-center rounded-2xl border border-[#EC4899]/45 text-[#EC4899] shadow-[0_0_24px_rgba(236,72,153,0.28)] transition-colors hover:text-[#F5F7FF] lg:flex"
              >
                <LinkedInGlyph className="h-4 w-4" />
              </a>
            )}
            <div
              aria-hidden="true"
              className="contact-node-float-3 glass-chip-3d pointer-events-none absolute -top-4 left-8 z-20 hidden items-center gap-1.5 rounded-full border border-[#369BFF]/35 px-3 py-1 font-mono text-[10px] text-[#369BFF] lg:inline-flex"
            >
              <MapPin className="h-3 w-3" />
              <span>{identity.location}</span>
            </div>

            {/* Main Holographic Frosted-Glass Control Panel */}
            <div
              style={{
                '--glass-glow': 'rgba(54, 155, 255, 0.24)',
                '--glass-border-gradient':
                  'linear-gradient(135deg, rgba(245, 247, 255, 0.34) 0%, rgba(54, 155, 255, 0.56) 30%, rgba(167, 139, 250, 0.28) 65%, rgba(236, 72, 153, 0.44) 100%)',
              }}
              className="glass-panel-3d skills-panel-float-slow relative overflow-hidden rounded-3xl p-6 sm:p-8"
            >
              {/* Subtle corner glow + top glass reflection */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-16 -right-16 h-48 w-48 rounded-full bg-[#A78BFA]/16 blur-3xl"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[linear-gradient(122deg,rgba(255,255,255,0.09)_0%,rgba(255,255,255,0.02)_30%,transparent_54%)]"
              />

              <div className="relative z-10">
                <div className="mb-6 flex items-center justify-between border-b border-[#F5F7FF]/10 pb-4">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-widest text-[#369BFF]">
                      Direct Message Composer
                    </p>
                    <p className="mt-0.5 text-xs text-[#F5F7FF]/60">
                      Composes a pre-filled draft straight into your mail app
                    </p>
                  </div>
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full bg-[#369BFF] shadow-[0_0_10px_#369BFF]"
                  />
                </div>

                {status === 'launched' ? (
                  <div
                    role="status"
                    className="space-y-5 rounded-2xl border border-[#369BFF]/35 bg-[#070B18]/65 p-6 backdrop-blur-md"
                  >
                    <div className="flex items-start gap-3.5">
                      <CheckCircle2
                        className="mt-0.5 h-6 w-6 shrink-0 text-emerald-400"
                        aria-hidden="true"
                      />
                      <div>
                        <h3 className="font-heading text-lg font-bold text-[#F5F7FF]">
                          Email draft ready in your mail app
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-[#F5F7FF]/75">
                          Your default email client was triggered with your message details. Hit send
                          there, or copy the details below if your browser does not have a mail app
                          linked.
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-3">
                      {mailtoHref && (
                        <a
                          href={mailtoHref}
                          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#369BFF] bg-[#369BFF] px-4 py-2 font-mono text-xs font-medium text-[#070B18] shadow-[0_0_20px_rgba(54,155,255,0.28)]"
                        >
                          <Mail className="h-4 w-4" aria-hidden="true" />
                          <span>Open Mail App Again</span>
                        </a>
                      )}

                      {resolvedEmail && (
                        <button
                          type="button"
                          onClick={() => handleCopy(resolvedEmail, 'email')}
                          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#F5F7FF]/20 bg-[#101A32]/75 px-4 py-2 font-mono text-xs text-[#F5F7FF] transition-colors hover:border-[#369BFF]/60"
                        >
                          <Copy className="h-3.5 w-3.5 text-[#369BFF]" aria-hidden="true" />
                          <span>{copiedState === 'email' ? 'Email Copied!' : 'Copy Email'}</span>
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={handleReset}
                        className="inline-flex min-h-[44px] items-center rounded-xl border border-[#F5F7FF]/15 bg-transparent px-4 py-2 font-mono text-xs text-[#F5F7FF]/75 transition-colors hover:text-[#F5F7FF]"
                      >
                        Write Another Message
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-4">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <FloatingField
                        id={`${formUid}-name`}
                        name="name"
                        label="Your Name"
                        value={formValues.name}
                        onChange={handleChange('name')}
                        error={errors.name}
                        disabled={status === 'preparing'}
                      />
                      <FloatingField
                        id={`${formUid}-email`}
                        name="email"
                        type="email"
                        label="Your Email"
                        value={formValues.email}
                        onChange={handleChange('email')}
                        error={errors.email}
                        disabled={status === 'preparing'}
                      />
                    </div>

                    <FloatingField
                      id={`${formUid}-subject`}
                      name="subject"
                      label="Subject"
                      value={formValues.subject}
                      onChange={handleChange('subject')}
                      error={errors.subject}
                      disabled={status === 'preparing'}
                    />

                    <FloatingField
                      id={`${formUid}-message`}
                      name="message"
                      label="Your Message"
                      value={formValues.message}
                      onChange={handleChange('message')}
                      error={errors.message}
                      multiline
                      disabled={status === 'preparing'}
                    />

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                      <button
                        type="submit"
                        data-magnetic="true"
                        disabled={status === 'preparing' || !resolvedEmail}
                        className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-[#369BFF] bg-[linear-gradient(135deg,#369BFF_0%,#6366F1_65%,#A78BFA_100%)] px-6 py-3 font-mono text-xs font-medium tracking-wide text-[#070B18] shadow-[0_0_28px_rgba(54,155,255,0.34)] transition-[opacity,transform,box-shadow] duration-150 hover:opacity-95 hover:shadow-[0_0_36px_rgba(167,139,250,0.45)] disabled:opacity-60"
                      >
                        {status === 'preparing' ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                            <span>Preparing draft...</span>
                          </>
                        ) : (
                          <>
                            <span>Send Message</span>
                            <ArrowRight className="h-4 w-4" aria-hidden="true" />
                          </>
                        )}
                      </button>

                      {resolvedEmail && (
                        <button
                          type="button"
                          onClick={() => handleCopy(resolvedEmail, 'email')}
                          className="inline-flex min-h-[44px] items-center gap-1.5 font-mono text-xs text-[#F5F7FF]/65 transition-colors hover:text-[#369BFF]"
                        >
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>
                            {copiedState === 'email' ? 'Address copied!' : 'Copy email address'}
                          </span>
                        </button>
                      )}
                    </div>
                  </form>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
      </CinematicCameraStage>
    </section>
  )
}
