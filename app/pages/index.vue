<script setup lang="ts">
import { useDirectorStore } from '~/stores/director'

useHead({
   title: 'Ameen Mohamed — Software Engineer & Frontend Developer',
   script: [
      {
         type: 'application/ld+json',
         innerHTML: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Person',
            name: 'Ameen Mohamed',
            jobTitle: 'Software Engineer & Frontend Developer',
            url: 'https://ameen.dev',
            sameAs: [
               'https://github.com/ameenmv',
               'https://linkedin.com/in/ameenmv',
               'https://youtube.com/@ameenmv',
               'https://npmjs.com/~ameenmv',
            ],
            knowsAbout: ['Vue.js', 'Nuxt.js', 'Three.js', 'GSAP', 'TypeScript', 'WebGL'],
            worksFor: { '@type': 'Organization', name: 'neop' },
            alumniOf: { '@type': 'CollegeOrUniversity', name: 'Mansoura University' },
         }),
      },
   ],
})

// ── Scroll Pipeline ──
useSmoothScroll()
useScrollProgress()

const director = useDirectorStore()

// ── Scroll Animations ──
const { revealElement, revealStagger, revealScale } = useScrollAnimations()

onMounted(async () => {
   await nextTick()

   // Hero — staggered entrance
   revealStagger('#hero-section .hero-content', '.hero-anim', { y: 40, stagger: 0.12, duration: 1, start: 'top 90%' })

   // Journey
   revealElement('#journey-header', { y: 50, duration: 0.9 })
   revealStagger('#journey-cards', '.journey-card', { y: 60, stagger: 0.2, duration: 0.8 })

   // Masterpiece
   revealElement('#masterpiece-header', { y: 50, duration: 0.9 })
   revealScale('#loop-grid', '.loop-item', { scale: 0.7, stagger: 0.12, duration: 0.7 })
   revealStagger('#features-grid', '.feature-card', { y: 40, stagger: 0.1, duration: 0.7 })

   // Projects
   revealElement('#projects-header', { y: 50, duration: 0.9 })
   revealStagger('#projects-grid', '.project-card', { y: 50, stagger: 0.15, duration: 0.8 })

   // Arsenal
   revealElement('#arsenal-header', { y: 50, duration: 0.9 })
   revealElement('#arsenal-terminal', { y: 80, duration: 1.1, delay: 0.15 })
   revealStagger('#oss-grid', '.oss-card', { y: 40, stagger: 0.12, duration: 0.7 })

   // Content
   revealElement('#content-header', { y: 50, duration: 0.9 })
   revealStagger('#content-grid', '.content-card', { y: 40, stagger: 0.12, duration: 0.7 })

   // Contact
   revealStagger('#contact-section .contact-content', '.contact-anim', { y: 40, stagger: 0.12, duration: 0.9 })
})
</script>

<template>
   <main class="relative">
      <SectionsHeroSection />
      <SectionsJourneySection />
      <SectionsMasterpieceSection />
      <SectionsProjectsSection />
      <SectionsArsenalSection />
      <SectionsContentSection />
      <SectionsContactSection />
   </main>
</template>

<style scoped>
.act-section {
   background: transparent;
   position: relative;
}
</style>
