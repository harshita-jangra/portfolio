import { useEffect, useState } from 'react'
import { audioManager } from '../utils/audioManager.js'

/**
 * React hook subscribing to the centralized PortfolioAudioManager state and controls.
 */
export function useAudio() {
  const [state, setState] = useState(() => audioManager.getState())

  useEffect(() => {
    const unsubscribe = audioManager.subscribe(setState)
    if (audioManager.getState().enabled) {
      audioManager.armGestureUnlock()
    }
    return unsubscribe
  }, [])

  return {
    soundEnabled: state.enabled,
    volume: state.volume,
    toggleSound: () => audioManager.toggleEnabled(),
    setSoundEnabled: (enabled) => audioManager.setEnabled(enabled),
    setVolume: (volume) => audioManager.setVolume(volume),
    playSound: (key, options) => audioManager.play(key, options),
  }
}
