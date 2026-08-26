import { ref, readonly } from 'vue'

export type AppMode = 'clean' | 'chaos'
export type TransitionStage = 'idle' | 'fadeout_website' | 'glass_emerging' | 'glass_interactive' | 'shattering' | 'reveal_new_site'

const currentMode = ref<AppMode>('clean')
const isTransitioning = ref(false)
const transitionStage = ref<TransitionStage>('idle')
const transitionOrigin = ref<{ x: number; y: number }>({ x: 50, y: 50 })

export function useMode() {
  const initMode = () => {
    if (typeof window === 'undefined') return
    const saved = localStorage.getItem('managia_mode') as AppMode | null
    if (saved === 'chaos' || saved === 'clean') {
      currentMode.value = saved
    }

    // Preload glass atlas textures to prevent any GPU stutter/lag
    const urls = [
      'https://cdn.jsdelivr.net/gh/gughigug/broken-by-design-assets@main/atlas-desktop.png',
      'https://cdn.jsdelivr.net/gh/gughigug/broken-by-design-assets@main/atlas-mobile.png',
    ]
    urls.forEach((url) => {
      const img = new Image()
      img.src = url
    })
  }

  const startChaosTransition = (origin?: { x: number; y: number }) => {
    if (isTransitioning.value) return

    if (origin) {
      transitionOrigin.value = origin
    } else if (typeof window !== 'undefined') {
      transitionOrigin.value = {
        x: window.innerWidth / 2,
        y: window.innerHeight / 2,
      }
    }

    isTransitioning.value = true
    // Stage 1: Slow, cinematic fade out of the current website into black abyss (1.4s)
    transitionStage.value = 'fadeout_website'

    // Stage 2: Slowly emerge the 3D glass component from the abyss (1.6s)
    setTimeout(() => {
      transitionStage.value = 'glass_emerging'
    }, 1400)

    // Stage 3: Make glass fully interactive & display tap prompt
    setTimeout(() => {
      transitionStage.value = 'glass_interactive'
    }, 3000)
  }

  const triggerShatter = (origin?: { x: number; y: number }) => {
    if (transitionStage.value !== 'glass_interactive' && transitionStage.value !== 'glass_emerging') return

    if (origin) {
      transitionOrigin.value = origin
    }

    // Stage 4: Shards shatter & blast apart; under-text & cracks are instantly removed
    transitionStage.value = 'shattering'

    // Step A: Switch underlying website to chaos under the black curtain
    setTimeout(() => {
      currentMode.value = 'chaos'
      if (typeof window !== 'undefined') {
        localStorage.setItem('managia_mode', 'chaos')
      }
      // Stage 5: Black curtain smoothly fades out to reveal new website
      transitionStage.value = 'reveal_new_site'
    }, 600)

    // Step B: Complete transition smoothly
    setTimeout(() => {
      isTransitioning.value = false
      transitionStage.value = 'idle'
    }, 1400)
  }

  const setMode = (mode: AppMode, origin?: { x: number; y: number }) => {
    if (mode === 'chaos') {
      startChaosTransition(origin)
    } else {
      // Switching back to clean
      isTransitioning.value = true
      transitionStage.value = 'fadeout_website'
      setTimeout(() => {
        currentMode.value = 'clean'
        if (typeof window !== 'undefined') {
          localStorage.setItem('managia_mode', 'clean')
        }
      }, 500)
      setTimeout(() => {
        isTransitioning.value = false
        transitionStage.value = 'idle'
      }, 1000)
    }
  }

  const toggleMode = (origin?: { x: number; y: number }) => {
    if (currentMode.value === 'clean') {
      startChaosTransition(origin)
    } else {
      setMode('clean', origin)
    }
  }

  return {
    mode: readonly(currentMode),
    isTransitioning: readonly(isTransitioning),
    transitionStage: readonly(transitionStage),
    transitionOrigin: readonly(transitionOrigin),
    startChaosTransition,
    triggerShatter,
    toggleMode,
    setMode,
    initMode,
  }
}
