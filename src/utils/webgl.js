/**
 * Probes whether a WebGL rendering context can be created in the current browser,
 * immediately releasing the temporary test context if successful.
 */
export function isWebGLAvailable() {
  if (typeof document === 'undefined' || typeof window === 'undefined') {
    return false
  }

  try {
    const canvas = document.createElement('canvas')
    const gl =
      canvas.getContext('webgl2') ||
      canvas.getContext('webgl') ||
      canvas.getContext('experimental-webgl')

    if (!gl) {
      return false
    }

    const loseContext = gl.getExtension('WEBGL_lose_context')
    if (loseContext) {
      loseContext.loseContext()
    }
    return true
  } catch {
    return false
  }
}

/**
 * Pure decision helper determining whether to mount the interactive 3D hero scene
 * or fall back to the static blueprint SVG.
 */
export function shouldUse3DHero({
  webGLSupported,
  prefersReducedMotion,
  hardwareConcurrency,
  deviceMemory,
  contextLost = false,
  hasError = false,
}) {
  if (!webGLSupported || prefersReducedMotion || contextLost || hasError) {
    return false
  }
  if (typeof hardwareConcurrency === 'number' && hardwareConcurrency <= 2) {
    return false
  }
  if (typeof deviceMemory === 'number' && deviceMemory <= 2) {
    return false
  }
  return true
}

/**
 * Evaluates current browser capabilities and preferences for 3D hero eligibility.
 */
export function evaluateHeroVisualSupport({ contextLost = false, hasError = false } = {}) {
  if (typeof window === 'undefined' || typeof navigator === 'undefined') {
    return false
  }

  const prefersReducedMotion =
    typeof window.matchMedia === 'function'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false

  return shouldUse3DHero({
    webGLSupported: isWebGLAvailable(),
    prefersReducedMotion,
    hardwareConcurrency: navigator.hardwareConcurrency,
    deviceMemory: navigator.deviceMemory,
    contextLost,
    hasError,
  })
}
