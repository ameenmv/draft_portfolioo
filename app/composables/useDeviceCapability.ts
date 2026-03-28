import { getGPUTier } from 'detect-gpu'

export type QualityTier = 'high' | 'medium' | 'low'

export function useDeviceCapability() {
  const tier = ref<QualityTier>('high')
  const isReady = ref(false)

  onMounted(async () => {
    try {
      const gpuTier = await getGPUTier()

      if (gpuTier.tier <= 1 || gpuTier.isMobile) {
        tier.value = 'low'
      } else if (gpuTier.tier === 2) {
        tier.value = 'medium'
      } else {
        tier.value = 'high'
      }
    } catch {
      // Fallback to medium if detection fails
      tier.value = 'medium'
    } finally {
      isReady.value = true
    }
  })

  const dpr = computed(() => {
    const base = typeof window !== 'undefined' ? window.devicePixelRatio : 1
    switch (tier.value) {
      case 'low': return Math.min(base, 1)
      case 'medium': return Math.min(base, 1.5)
      case 'high': return Math.min(base, 2)
    }
  })

  return { tier, dpr, isReady }
}
