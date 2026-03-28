export function useSmoothScroll() {
  const lenis = ref<any>(null)

  let tickerCallback: ((time: number) => void) | null = null

  onMounted(async () => {
    // ALL browser-dependent imports happen here — NEVER at module level
    const { default: Lenis } = await import('lenis')
    const { gsap } = await import('gsap')
    const { ScrollTrigger } = await import('gsap/ScrollTrigger')

    gsap.registerPlugin(ScrollTrigger)

    lenis.value = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true,
      touchMultiplier: 1.5,
    })

    // ═══ THE BRIDGE: Lenis ↔ GSAP ScrollTrigger ═══
    lenis.value.on('scroll', ScrollTrigger.update)

    tickerCallback = (time: number) => {
      lenis.value?.raf(time * 1000)
    }
    gsap.ticker.add(tickerCallback)
    gsap.ticker.lagSmoothing(0)
  })

  onUnmounted(async () => {
    if (tickerCallback) {
      const { gsap } = await import('gsap')
      gsap.ticker.remove(tickerCallback)
      tickerCallback = null
    }

    lenis.value?.destroy()
    lenis.value = null
  })

  return { lenis }
}
