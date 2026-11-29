const STORAGE_ENABLED_KEY = 'portfolio_sound_enabled'
const STORAGE_VOLUME_KEY = 'portfolio_sound_volume'

const SOUND_CATALOG = {
  // Section transitions
  'hero-to-about': { src: '/sounds/hero-to-about.mp3', gain: 0.56, category: 'transition', cooldownMs: 950 },
  'about-to-skills': { src: '/sounds/about-to-skills.mp3', gain: 0.54, category: 'transition', cooldownMs: 950 },
  'skills-to-projects': { src: '/sounds/skills-to-projects.mp3', gain: 0.58, category: 'transition', cooldownMs: 1000 },
  'projects-to-opensource': { src: '/sounds/projects-to-opensource.mp3', gain: 0.56, category: 'transition', cooldownMs: 950 },
  'opensource-to-profiles': { src: '/sounds/opensource-to-profiles.mp3', gain: 0.54, category: 'transition', cooldownMs: 950 },
  'profiles-to-contact': { src: '/sounds/profiles-to-contact.mp3', gain: 0.56, category: 'transition', cooldownMs: 950 },

  // Interactive UI & showcase cues
  navClick: { src: '/sounds/nav-click.mp3', gain: 0.42, category: 'ui', cooldownMs: 90 },
  uiHover: { src: '/sounds/ui-hover.mp3', gain: 0.16, category: 'hover', cooldownMs: 150 },
  uiClick: { src: '/sounds/ui-click.mp3', gain: 0.38, category: 'ui', cooldownMs: 80 },
  envelopeOpen: { src: '/sounds/envelope-open.mp3', gain: 0.58, category: 'feature', cooldownMs: 320 },
  cardInteract: { src: '/sounds/card-interact.mp3', gain: 0.28, category: 'hover', cooldownMs: 180 },
  showcaseSlide: { src: '/sounds/showcase-slide.mp3', gain: 0.44, category: 'feature', cooldownMs: 260 },
  modalOpen: { src: '/sounds/modal-open.mp3', gain: 0.46, category: 'feature', cooldownMs: 250 },
  modalClose: { src: '/sounds/modal-close.mp3', gain: 0.4, category: 'feature', cooldownMs: 220 },
}

const ESSENTIAL_PRELOAD_KEYS = ['navClick', 'uiHover', 'uiClick']

function readSessionEnabled() {
  if (typeof window === 'undefined') return false
  try {
    return window.sessionStorage.getItem(STORAGE_ENABLED_KEY) === 'true'
  } catch {
    return false
  }
}

function readSessionVolume() {
  if (typeof window === 'undefined') return 0.65
  try {
    const raw = Number(window.sessionStorage.getItem(STORAGE_VOLUME_KEY))
    if (Number.isFinite(raw) && raw >= 0 && raw <= 1) {
      return raw
    }
  } catch {
    // Ignore restricted sessionStorage errors.
  }
  return 0.65
}

function isReducedMotionPreferred() {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

/**
 * Centralized Web Audio API sound manager with session persistence (default OFF),
 * master volume control, transition crossfading/cooldowns, autoplay unlock handling,
 * essential preloading, and graceful fallback on load/decode errors.
 */
class PortfolioAudioManager {
  constructor() {
    this.enabled = readSessionEnabled()
    this.volume = readSessionVolume()
    this.ctx = null
    this.masterGain = null
    this.unlocked = false
    this.buffers = new Map()
    this.pendingLoads = new Map()
    this.failedKeys = new Set()
    this.lastPlayedAt = new Map()
    this.activeTransition = null // { source, gainNode }
    this.activeSources = new Set()
    this.listeners = new Set()
    this.unlockBound = false
  }

  subscribe(listener) {
    this.listeners.add(listener)
    return () => this.listeners.delete(listener)
  }

  emitChange() {
    const snapshot = this.getState()
    for (const listener of this.listeners) {
      listener(snapshot)
    }
  }

  getState() {
    return {
      enabled: this.enabled,
      volume: this.volume,
    }
  }

  ensureContext() {
    if (typeof window === 'undefined') return null
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext
      if (!AudioCtx) return null
      try {
        this.ctx = new AudioCtx()
        this.masterGain = this.ctx.createGain()
        this.masterGain.gain.value = this.enabled ? this.volume : 0
        this.masterGain.connect(this.ctx.destination)
      } catch {
        this.ctx = null
        this.masterGain = null
        return null
      }
    }
    return this.ctx
  }

  unlockFromGesture() {
    const ctx = this.ensureContext()
    if (!ctx) return false
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {})
    }
    this.unlocked = true
    if (this.enabled) {
      this.preloadEssentials()
    }
    return true
  }

  armGestureUnlock() {
    if (typeof window === 'undefined' || this.unlockBound || this.unlocked) return
    this.unlockBound = true

    const handleGesture = () => {
      this.unlockFromGesture()
      window.removeEventListener('pointerdown', handleGesture)
      window.removeEventListener('keydown', handleGesture)
      this.unlockBound = false
    }

    window.addEventListener('pointerdown', handleGesture, { passive: true, once: true })
    window.addEventListener('keydown', handleGesture, { passive: true, once: true })
  }

  preloadEssentials() {
    for (const key of ESSENTIAL_PRELOAD_KEYS) {
      void this.loadBuffer(key)
    }
  }

  async loadBuffer(key) {
    const entry = SOUND_CATALOG[key]
    if (!entry || this.failedKeys.has(key)) return null
    if (this.buffers.has(key)) return this.buffers.get(key)
    if (this.pendingLoads.has(key)) return this.pendingLoads.get(key)

    const ctx = this.ensureContext()
    if (!ctx) return null

    const loadPromise = (async () => {
      try {
        const res = await fetch(entry.src)
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        const arrayBuf = await res.arrayBuffer()
        const decoded = await ctx.decodeAudioData(arrayBuf)
        this.buffers.set(key, decoded)
        return decoded
      } catch {
        this.failedKeys.add(key)
        return null
      } finally {
        this.pendingLoads.delete(key)
      }
    })()

    this.pendingLoads.set(key, loadPromise)
    return loadPromise
  }

  stopAllActive() {
    for (const item of this.activeSources) {
      try {
        item.source.stop()
      } catch {
        // Ignore already-stopped sources.
      }
    }
    this.activeSources.clear()
    this.activeTransition = null
  }

  setEnabled(nextEnabled) {
    const next = Boolean(nextEnabled)
    this.enabled = next
    try {
      window.sessionStorage.setItem(STORAGE_ENABLED_KEY, String(next))
    } catch {
      // Ignore storage errors.
    }

    if (next) {
      this.unlockFromGesture()
      const ctx = this.ensureContext()
      if (ctx && this.masterGain) {
        const now = ctx.currentTime
        this.masterGain.gain.cancelScheduledValues(now)
        this.masterGain.gain.setTargetAtTime(this.volume, now, 0.025)
      }
      this.preloadEssentials()
      void this.play('uiClick', { bypassCooldown: true })
    } else {
      if (this.ctx && this.masterGain) {
        const now = this.ctx.currentTime
        this.masterGain.gain.cancelScheduledValues(now)
        this.masterGain.gain.setTargetAtTime(0, now, 0.02)
      }
      this.stopAllActive()
    }

    this.emitChange()
  }

  toggleEnabled() {
    this.setEnabled(!this.enabled)
    return this.enabled
  }

  setVolume(nextVolume) {
    const clamped = Math.max(0, Math.min(1, Number(nextVolume) || 0))
    this.volume = clamped
    try {
      window.sessionStorage.setItem(STORAGE_VOLUME_KEY, clamped.toFixed(2))
    } catch {
      // Ignore storage errors.
    }

    if (this.ctx && this.masterGain && this.enabled) {
      const now = this.ctx.currentTime
      this.masterGain.gain.cancelScheduledValues(now)
      this.masterGain.gain.setTargetAtTime(clamped, now, 0.02)
    }

    this.emitChange()
  }

  async play(key, options = {}) {
    if (!this.enabled || this.volume <= 0.005) return false
    const entry = SOUND_CATALOG[key]
    if (!entry) return false

    if (entry.category === 'transition' && isReducedMotionPreferred()) {
      return false
    }

    const nowMs = performance.now()
    if (!options.bypassCooldown) {
      const last = this.lastPlayedAt.get(key) ?? 0
      if (nowMs - last < entry.cooldownMs) {
        return false
      }
      if (entry.category === 'transition') {
        const lastAnyTransition = this.lastPlayedAt.get('__transition__') ?? 0
        if (nowMs - lastAnyTransition < 480) {
          return false
        }
      }
    }

    const ctx = this.ensureContext()
    if (!ctx || !this.masterGain) return false

    if (ctx.state === 'suspended') {
      try {
        await ctx.resume()
      } catch {
        return false
      }
      if (ctx.state !== 'running') return false
    }

    this.lastPlayedAt.set(key, nowMs)
    if (entry.category === 'transition') {
      this.lastPlayedAt.set('__transition__', nowMs)
    }

    const buffer = await this.loadBuffer(key)
    if (!buffer || !this.enabled) return false

    try {
      const source = ctx.createBufferSource()
      source.buffer = buffer

      const cueGain = ctx.createGain()
      const targetGain = entry.gain * (options.gainScale ?? 1)
      const now = ctx.currentTime

      // Smooth attack envelope for transitions to avoid abrupt start
      if (entry.category === 'transition') {
        cueGain.gain.setValueAtTime(0.001, now)
        cueGain.gain.linearRampToValueAtTime(targetGain, now + 0.06)

        if (this.activeTransition) {
          const prev = this.activeTransition
          try {
            prev.gainNode.gain.cancelScheduledValues(now)
            prev.gainNode.gain.setValueAtTime(prev.gainNode.gain.value, now)
            prev.gainNode.gain.linearRampToValueAtTime(0.0001, now + 0.14)
            prev.source.stop(now + 0.15)
          } catch {
            // Ignore cleanup errors.
          }
        }
      } else {
        cueGain.gain.setValueAtTime(targetGain, now)
      }

      source.connect(cueGain)
      cueGain.connect(this.masterGain)

      const record = { source, gainNode: cueGain }
      this.activeSources.add(record)
      if (entry.category === 'transition') {
        this.activeTransition = record
      }

      source.onended = () => {
        this.activeSources.delete(record)
        if (this.activeTransition === record) {
          this.activeTransition = null
        }
        try {
          cueGain.disconnect()
        } catch {
          // Ignore disconnect errors.
        }
      }

      source.start(now)
      return true
    } catch {
      return false
    }
  }
}

export const audioManager = new PortfolioAudioManager()
export const TRANSITION_SOUND_KEYS = [
  'hero-to-about',
  'about-to-skills',
  'skills-to-projects',
  'projects-to-opensource',
  'opensource-to-profiles',
  'profiles-to-contact',
]
