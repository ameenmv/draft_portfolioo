import { useDirectorStore, type ActName } from '~/stores/director';

/** Section ↔ Act mapping for ScrollTrigger instances */
const SECTION_MAP: { id: string; act: ActName }[] = [
  { id: '#hero-section', act: 'hero' },
  { id: '#journey-section', act: 'journey' },
  { id: '#masterpiece-section', act: 'masterpiece' },
  { id: '#arsenal-section', act: 'arsenal' },
  { id: '#contact-section', act: 'contact' },
]

export function useScrollProgress() {
  const director = useDirectorStore()

  // Keep references for cleanup
  const triggers: any[] = []

  onMounted(async () => {
    // Dynamic import — GSAP ScrollTrigger uses DOM APIs (not SSR-safe)
    const { gsap } = await import('gsap')
    const { ScrollTrigger } = await import('gsap/ScrollTrigger')

    gsap.registerPlugin(ScrollTrigger)

    // Wait one tick to ensure DOM sections are rendered
    await nextTick()

    SECTION_MAP.forEach(({ id, act }) => {
      const el = document.querySelector(id)
      if (!el) {
        console.warn(`[useScrollProgress] Section "${id}" not found in DOM`)
        return
      }

      const trigger = ScrollTrigger.create({
        trigger: id,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
        onUpdate: (self) => {
          director.updateProgress(act, self.progress)
        },
      })

      triggers.push(trigger)
    })
  })

  onUnmounted(() => {
    triggers.forEach((trigger) => trigger.kill())
    triggers.length = 0
  })

  return {
    scrollProgress: director.scrollProgress,
    currentAct: computed(() => director.currentAct),
  }
}
