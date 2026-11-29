import { useEffect, useRef, useState } from 'react'

const PARTICLE_COLORS = [
  '54, 155, 255', // Electric blue (#369BFF)
  '167, 139, 250', // Violet (#A78BFA)
  '236, 72, 153', // Subtle pink (#EC4899)
  '147, 197, 253', // Ice blue highlight
]

const MOBILE_AMBIENT_MOTES = [
  { top: '12%', left: '14%', size: 'h-1.5 w-1.5', color: 'bg-[#369BFF]', glow: 'shadow-[0_0_10px_#369BFF]', delay: '0s', duration: '5.2s' },
  { top: '20%', left: '82%', size: 'h-2 w-2', color: 'bg-[#A78BFA]', glow: 'shadow-[0_0_12px_#A78BFA]', delay: '0.8s', duration: '6.1s' },
  { top: '34%', left: '8%', size: 'h-1 w-1', color: 'bg-[#EC4899]', glow: 'shadow-[0_0_8px_#EC4899]', delay: '1.4s', duration: '4.8s' },
  { top: '42%', left: '90%', size: 'h-1.5 w-1.5', color: 'bg-[#369BFF]', glow: 'shadow-[0_0_10px_#369BFF]', delay: '0.4s', duration: '5.8s' },
  { top: '56%', left: '16%', size: 'h-1.5 w-1.5', color: 'bg-[#A78BFA]', glow: 'shadow-[0_0_10px_#A78BFA]', delay: '1.9s', duration: '6.4s' },
  { top: '64%', left: '84%', size: 'h-1 w-1', color: 'bg-[#EC4899]', glow: 'shadow-[0_0_8px_#EC4899]', delay: '1.1s', duration: '5.5s' },
  { top: '78%', left: '22%', size: 'h-2 w-2', color: 'bg-[#369BFF]', glow: 'shadow-[0_0_12px_#369BFF]', delay: '0.6s', duration: '6.0s' },
  { top: '86%', left: '74%', size: 'h-1.5 w-1.5', color: 'bg-[#A78BFA]', glow: 'shadow-[0_0_10px_#A78BFA]', delay: '1.6s', duration: '5.4s' },
  { top: '28%', left: '34%', size: 'h-1 w-1', color: 'bg-[#369BFF]', glow: 'shadow-[0_0_8px_#369BFF]', delay: '2.1s', duration: '4.9s' },
  { top: '72%', left: '48%', size: 'h-1 w-1', color: 'bg-[#EC4899]', glow: 'shadow-[0_0_8px_#EC4899]', delay: '0.3s', duration: '5.7s' },
]

function readInteractiveParticleEligibility() {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return { interactive: false, reducedMotion: false }
  }
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches
  const desktopOrTablet = window.matchMedia('(min-width: 768px)').matches
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  return {
    interactive: finePointer && desktopOrTablet && !reducedMotion,
    reducedMotion,
  }
}

/**
 * Draws a crisp 4-point star sparkle centered at (x, y).
 */
function drawSparkle(ctx, x, y, radius, rotation, rgb, alpha) {
  ctx.save()
  ctx.translate(x, y)
  ctx.rotate(rotation)
  ctx.fillStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`
  ctx.beginPath()
  const inner = radius * 0.28
  for (let i = 0; i < 8; i += 1) {
    const r = i % 2 === 0 ? radius : inner
    const angle = (i * Math.PI) / 4
    const px = Math.cos(angle) * r
    const py = Math.sin(angle) * r
    if (i === 0) ctx.moveTo(px, py)
    else ctx.lineTo(px, py)
  }
  ctx.closePath()
  ctx.fill()
  ctx.restore()
}

/**
 * Section-scoped cursor particle, sparkle, and light-trail canvas for Coding Profiles.
 * On fine-pointer desktop/tablet, spawns electric-blue, violet, and pink glowing particles
 * following the cursor inside `containerRef`. On touch/mobile, disables cursor particles
 * and renders subtle ambient floating particles instead.
 */
export function ProfilesCursorParticles({ containerRef }) {
  const canvasRef = useRef(null)
  const [env, setEnv] = useState(readInteractiveParticleEligibility)

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return undefined
    }
    const pointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)')
    const widthQuery = window.matchMedia('(min-width: 768px)')
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')

    const sync = () => setEnv(readInteractiveParticleEligibility())

    pointerQuery.addEventListener('change', sync)
    widthQuery.addEventListener('change', sync)
    motionQuery.addEventListener('change', sync)

    return () => {
      pointerQuery.removeEventListener('change', sync)
      widthQuery.removeEventListener('change', sync)
      motionQuery.removeEventListener('change', sync)
    }
  }, [])

  useEffect(() => {
    if (!env.interactive) return undefined
    const containerEl = containerRef?.current
    const canvasEl = canvasRef.current
    if (!containerEl || !canvasEl) return undefined

    const ctx = canvasEl.getContext('2d')
    if (!ctx) return undefined

    let width = 0
    let height = 0
    let dpr = 1
    let rafId = null
    let lastTimestamp = 0

    const particles = []
    const trailPoints = []
    let pointerInside = false
    let pointerX = 0
    let pointerY = 0
    let prevPointerX = null
    let prevPointerY = null
    let glowOpacity = 0

    const syncCanvasSize = () => {
      const rect = containerEl.getBoundingClientRect()
      width = Math.max(1, Math.round(rect.width))
      height = Math.max(1, Math.round(rect.height))
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvasEl.width = Math.round(width * dpr)
      canvasEl.height = Math.round(height * dpr)
      canvasEl.style.width = `${width}px`
      canvasEl.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    syncCanvasSize()
    const resizeObserver =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(syncCanvasSize) : null
    resizeObserver?.observe(containerEl)

    const spawnParticle = (x, y, vxBase, vyBase, isSparkle) => {
      if (particles.length >= 120) {
        particles.shift()
      }
      const angle = Math.random() * Math.PI * 2
      const spread = isSparkle ? 14 + Math.random() * 22 : 8 + Math.random() * 26
      const colorRgb = PARTICLE_COLORS[Math.floor(Math.random() * PARTICLE_COLORS.length)]
      particles.push({
        x: x + (Math.random() - 0.5) * 8,
        y: y + (Math.random() - 0.5) * 8,
        vx: vxBase * 0.16 + Math.cos(angle) * spread,
        vy: vyBase * 0.16 + Math.sin(angle) * spread - (isSparkle ? 8 : 4),
        size: isSparkle ? 3.2 + Math.random() * 3.4 : 1.5 + Math.random() * 2.5,
        life: 0,
        maxLife: isSparkle ? 0.55 + Math.random() * 0.35 : 0.45 + Math.random() * 0.4,
        rotation: Math.random() * Math.PI,
        spin: (Math.random() - 0.5) * 3.2,
        isSparkle,
        colorRgb,
      })
    }

    const tick = (timestamp) => {
      const dt = lastTimestamp ? Math.min((timestamp - lastTimestamp) / 1000, 0.05) : 0.016
      lastTimestamp = timestamp

      ctx.clearRect(0, 0, width, height)

      // Smooth cursor aura inside the Profiles section
      const targetGlow = pointerInside ? 1 : 0
      glowOpacity += (targetGlow - glowOpacity) * Math.min(1, dt * 10)
      if (glowOpacity > 0.01) {
        const aura = ctx.createRadialGradient(pointerX, pointerY, 0, pointerX, pointerY, 64)
        aura.addColorStop(0, `rgba(54, 155, 255, ${(0.22 * glowOpacity).toFixed(3)})`)
        aura.addColorStop(0.45, `rgba(167, 139, 250, ${(0.12 * glowOpacity).toFixed(3)})`)
        aura.addColorStop(0.75, `rgba(236, 72, 153, ${(0.05 * glowOpacity).toFixed(3)})`)
        aura.addColorStop(1, 'rgba(54, 155, 255, 0)')
        ctx.fillStyle = aura
        ctx.beginPath()
        ctx.arc(pointerX, pointerY, 64, 0, Math.PI * 2)
        ctx.fill()
      }

      // Update & draw smooth fading light trail
      for (let i = trailPoints.length - 1; i >= 0; i -= 1) {
        trailPoints[i].age += dt
        if (trailPoints[i].age >= trailPoints[i].maxAge) {
          trailPoints.splice(i, 1)
        }
      }

      if (trailPoints.length > 1) {
        ctx.save()
        ctx.lineCap = 'round'
        ctx.lineJoin = 'round'
        for (let i = 1; i < trailPoints.length; i += 1) {
          const prev = trailPoints[i - 1]
          const curr = trailPoints[i]
          const progress = 1 - curr.age / curr.maxAge
          if (progress <= 0) continue

          const ratio = i / trailPoints.length
          const strokeRgb =
            ratio > 0.66
              ? '54, 155, 255'
              : ratio > 0.33
                ? '167, 139, 250'
                : '236, 72, 153'

          ctx.strokeStyle = `rgba(${strokeRgb}, ${(progress * 0.42).toFixed(3)})`
          ctx.lineWidth = Math.max(0.75, progress * 3.2)
          ctx.beginPath()
          ctx.moveTo(prev.x, prev.y)
          ctx.lineTo(curr.x, curr.y)
          ctx.stroke()
        }
        ctx.restore()
      }

      // Update & draw glowing motes + sparkles
      for (let i = particles.length - 1; i >= 0; i -= 1) {
        const p = particles[i]
        p.life += dt
        if (p.life >= p.maxLife) {
          particles.splice(i, 1)
          continue
        }

        const t = p.life / p.maxLife
        const alpha = (1 - t) * (1 - t)
        p.vx *= 0.96
        p.vy *= 0.96
        p.x += p.vx * dt
        p.y += p.vy * dt
        p.rotation += p.spin * dt

        if (p.isSparkle) {
          const sparkleSize = p.size * (0.65 + Math.sin(t * Math.PI) * 0.55)
          drawSparkle(ctx, p.x, p.y, sparkleSize, p.rotation, p.colorRgb, alpha * 0.92)
        } else {
          const glowR = p.size * 3.2
          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, glowR)
          grad.addColorStop(0, `rgba(${p.colorRgb}, ${(alpha * 0.9).toFixed(3)})`)
          grad.addColorStop(0.45, `rgba(${p.colorRgb}, ${(alpha * 0.35).toFixed(3)})`)
          grad.addColorStop(1, `rgba(${p.colorRgb}, 0)`)
          ctx.fillStyle = grad
          ctx.beginPath()
          ctx.arc(p.x, p.y, glowR, 0, Math.PI * 2)
          ctx.fill()
        }
      }

      if (particles.length > 0 || trailPoints.length > 0 || glowOpacity > 0.01) {
        rafId = window.requestAnimationFrame(tick)
      } else {
        rafId = null
        lastTimestamp = 0
      }
    }

    const startLoop = () => {
      if (rafId === null) {
        lastTimestamp = 0
        rafId = window.requestAnimationFrame(tick)
      }
    }

    const handlePointerMove = (event) => {
      if (event.pointerType !== 'mouse') return
      const rect = containerEl.getBoundingClientRect()
      const nextX = event.clientX - rect.left
      const nextY = event.clientY - rect.top
      pointerInside = true

      const vx = prevPointerX !== null ? (nextX - prevPointerX) * 6 : 0
      const vy = prevPointerY !== null ? (nextY - prevPointerY) * 6 : 0

      if (prevPointerX !== null && prevPointerY !== null) {
        const dx = nextX - prevPointerX
        const dy = nextY - prevPointerY
        const dist = Math.hypot(dx, dy)
        const steps = Math.min(4, Math.max(1, Math.floor(dist / 16)))
        for (let s = 1; s <= steps; s += 1) {
          const frac = s / steps
          const sx = prevPointerX + dx * frac
          const sy = prevPointerY + dy * frac
          spawnParticle(sx, sy, vx, vy, Math.random() < 0.28)
        }
      } else {
        spawnParticle(nextX, nextY, 0, 0, true)
      }

      trailPoints.push({ x: nextX, y: nextY, age: 0, maxAge: 0.26 })
      if (trailPoints.length > 18) {
        trailPoints.shift()
      }

      pointerX = nextX
      pointerY = nextY
      prevPointerX = nextX
      prevPointerY = nextY
      startLoop()
    }

    const handlePointerLeave = () => {
      pointerInside = false
      prevPointerX = null
      prevPointerY = null
      startLoop()
    }

    containerEl.addEventListener('pointermove', handlePointerMove, { passive: true })
    containerEl.addEventListener('pointerleave', handlePointerLeave)

    return () => {
      resizeObserver?.disconnect()
      containerEl.removeEventListener('pointermove', handlePointerMove)
      containerEl.removeEventListener('pointerleave', handlePointerLeave)
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId)
      }
    }
  }, [env.interactive, containerRef])

  if (env.reducedMotion) {
    return null
  }

  if (!env.interactive) {
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[19] overflow-hidden">
        {MOBILE_AMBIENT_MOTES.map((mote, index) => (
          <span
            key={index}
            style={{
              top: mote.top,
              left: mote.left,
              animationDelay: mote.delay,
              animationDuration: mote.duration,
            }}
            className={`profiles-ambient-mote absolute rounded-full ${mote.size} ${mote.color} ${mote.glow}`}
          />
        ))}
      </div>
    )
  }

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[24] h-full w-full"
    />
  )
}
