import { defineStore } from 'pinia'

export type ActName = 'hero' | 'journey' | 'masterpiece' | 'arsenal' | 'contact'

interface CameraState {
  position: [number, number, number]
  target: [number, number, number]
}

const ACTS: ActName[] = ['hero', 'journey', 'masterpiece', 'arsenal', 'contact']

const CAMERA_PRESETS: Record<ActName, CameraState> = {
  hero: { position: [0, 0, 5], target: [0, 0, 0] },
  journey: { position: [3, 2, 8], target: [0, 1, 0] },
  masterpiece: { position: [-2, 1, 6], target: [0, 0.5, 0] },
  arsenal: { position: [0, 3, 7], target: [0, 0, -2] },
  contact: { position: [0, 0, 10], target: [0, 0, 0] },
}

export const useDirectorStore = defineStore('director', () => {
  // ── State ──
  const currentAct = ref<ActName>('hero')

  const scrollProgress = reactive<Record<ActName, number>>({
    hero: 0,
    journey: 0,
    masterpiece: 0,
    arsenal: 0,
    contact: 0,
  })

  // ── Getters ──

  /** Keep current + adjacent acts mounted for smooth transitions */
  const activeScenes = computed<Set<ActName>>(() => {
    const scenes = new Set<ActName>()
    const idx = ACTS.indexOf(currentAct.value)

    if (idx > 0) scenes.add(ACTS[idx - 1])
    scenes.add(ACTS[idx])
    if (idx < ACTS.length - 1) scenes.add(ACTS[idx + 1])

    return scenes
  })

  /** Camera preset for the current act */
  const cameraState = computed<CameraState>(() => CAMERA_PRESETS[currentAct.value])

  // ── Actions ──

  function setAct(act: ActName) {
    if (currentAct.value === act) return
    currentAct.value = act
  }

  function updateProgress(act: ActName, progress: number) {
    scrollProgress[act] = progress

    // Auto-detect dominant act based on visibility threshold
    if (progress > 0.3 && progress < 0.8) {
      setAct(act)
    }
  }

  return {
    currentAct,
    scrollProgress,
    activeScenes,
    cameraState,
    setAct,
    updateProgress,
  }
})
