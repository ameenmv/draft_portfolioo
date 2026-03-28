/**
 * useScrollAnimations — Reusable GSAP ScrollTrigger reveal utilities
 *
 * Provides helper functions to create scroll-triggered entrance animations
 * for DOM elements. All animations are client-only (use inside onMounted).
 */
export function useScrollAnimations() {
  const animations: any[] = []

  async function initGSAP() {
    const { gsap } = await import('gsap')
    const { ScrollTrigger } = await import('gsap/ScrollTrigger')
    gsap.registerPlugin(ScrollTrigger)
    return { gsap, ScrollTrigger }
  }

  /**
   * Fade + slide up a single element when it enters the viewport
   */
  async function revealElement(
    selector: string,
    options: {
      y?: number
      duration?: number
      delay?: number
      start?: string
    } = {},
  ) {
    const { gsap, ScrollTrigger } = await initGSAP()
    const { y = 60, duration = 1, delay = 0, start = 'top 85%' } = options

    const el = document.querySelector(selector)
    if (!el) return

    gsap.set(el, { y, opacity: 0 })

    const anim = gsap.to(el, {
      y: 0,
      opacity: 1,
      duration,
      delay,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: el,
        start,
        toggleActions: 'play none none reverse',
      },
    })

    animations.push(anim)
  }

  /**
   * Stagger-reveal multiple children of a container
   */
  async function revealStagger(
    containerSelector: string,
    childSelector: string,
    options: {
      y?: number
      duration?: number
      stagger?: number
      start?: string
    } = {},
  ) {
    const { gsap, ScrollTrigger } = await initGSAP()
    const { y = 50, duration = 0.8, stagger = 0.15, start = 'top 85%' } = options

    const container = document.querySelector(containerSelector)
    if (!container) return

    const children = container.querySelectorAll(childSelector)
    if (!children.length) return

    gsap.set(children, { y, opacity: 0 })

    const anim = gsap.to(children, {
      y: 0,
      opacity: 1,
      duration,
      stagger,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: container,
        start,
        toggleActions: 'play none none reverse',
      },
    })

    animations.push(anim)
  }

  /**
   * Scale-in reveal for elements
   */
  async function revealScale(
    containerSelector: string,
    childSelector: string,
    options: {
      scale?: number
      duration?: number
      stagger?: number
      start?: string
    } = {},
  ) {
    const { gsap, ScrollTrigger } = await initGSAP()
    const { scale = 0.8, duration = 0.7, stagger = 0.1, start = 'top 85%' } = options

    const container = document.querySelector(containerSelector)
    if (!container) return

    const children = container.querySelectorAll(childSelector)
    if (!children.length) return

    gsap.set(children, { scale, opacity: 0 })

    const anim = gsap.to(children, {
      scale: 1,
      opacity: 1,
      duration,
      stagger,
      ease: 'back.out(1.4)',
      scrollTrigger: {
        trigger: container,
        start,
        toggleActions: 'play none none reverse',
      },
    })

    animations.push(anim)
  }

  // Cleanup
  onUnmounted(async () => {
    const { ScrollTrigger } = await import('gsap/ScrollTrigger')
    animations.forEach((anim) => {
      if (anim.scrollTrigger) anim.scrollTrigger.kill()
      anim.kill()
    })
    animations.length = 0
  })

  return { revealElement, revealStagger, revealScale }
}
