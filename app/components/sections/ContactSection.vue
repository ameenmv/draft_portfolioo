<script setup lang="ts">
import { EDUCATION, SOCIAL_LINKS, VOLUNTEERING } from '~/data/portfolio';
</script>

<template>
   <section id="contact-section" class="act-section min-h-screen flex items-center justify-center py-20">
      <div class="contact-content text-center px-6 max-w-3xl mx-auto">
         <!-- CTA -->
         <span class="contact-anim font-mono text-[10px] tracking-[0.4em] uppercase text-accent/50 block mb-3">
            Let's Connect
         </span>
         <h2 class="contact-anim text-5xl md:text-7xl font-bold tracking-[-0.03em] text-white/90 mb-6">
            Build Something
            <span class="bg-gradient-to-r from-accent to-emerald-300 bg-clip-text text-transparent">Extraordinary</span>
         </h2>
         <p class="contact-anim text-white/30 text-base max-w-md mx-auto mb-10 leading-relaxed">
            Looking for a front-end developer who treats code like craft? Let's talk.
         </p>

         <!-- Social links -->
         <div class="contact-anim flex flex-wrap justify-center gap-3 mb-16">
            <a v-for="link in SOCIAL_LINKS" :key="link.label" :href="link.href" target="_blank"
               class="group flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/[0.08] bg-white/[0.02] hover:border-accent/40 hover:bg-accent/[0.05] transition-all duration-300">
               <span>{{ link.icon }}</span>
               <span class="text-white/50 group-hover:text-accent text-sm font-medium transition-colors">
                  {{ link.label }}
               </span>
            </a>
         </div>

         <!-- Education -->
         <div class="contact-anim mb-12">
            <h3 class="font-mono text-[10px] tracking-[0.3em] uppercase text-white/20 mb-6">Education</h3>
            <div class="grid md:grid-cols-2 gap-4 text-left">
               <div v-for="edu in EDUCATION" :key="edu.school"
                  class="p-4 rounded-xl border border-white/[0.05] bg-white/[0.01]">
                  <h4 class="text-white/60 text-sm font-medium mb-1">{{ edu.school }}</h4>
                  <p class="text-accent/50 font-mono text-[11px] mb-2">{{ edu.university }}</p>
                  <p class="text-white/20 text-xs leading-relaxed">{{ edu.focus }}</p>
                  <p class="text-white/12 font-mono text-[10px] mt-2">{{ edu.period }}</p>
               </div>
            </div>
         </div>

         <!-- Volunteering -->
         <div class="contact-anim mb-12">
            <h3 class="font-mono text-[10px] tracking-[0.3em] uppercase text-white/20 mb-6">Leadership & Volunteering
            </h3>
            <div class="grid md:grid-cols-2 gap-4 text-left">
               <div v-for="vol in VOLUNTEERING" :key="vol.role"
                  class="p-4 rounded-xl border border-white/[0.05] bg-white/[0.01]">
                  <h4 class="text-white/60 text-sm font-medium mb-0.5">{{ vol.role }}</h4>
                  <p class="text-accent/50 font-mono text-[11px] mb-3">{{ vol.org }} · {{ vol.period }}</p>
                  <ul class="space-y-1.5">
                     <li v-for="(b, i) in vol.bullets" :key="i"
                        class="flex gap-2 text-white/20 text-[11px] leading-relaxed">
                        <span class="shrink-0 mt-1.5 w-1 h-1 rounded-full bg-accent/30" />
                        {{ b }}
                     </li>
                  </ul>
               </div>
            </div>
         </div>

         <!-- Footer -->
         <div class="text-white/8 font-mono text-[10px] tracking-widest uppercase">
            Designed & Engineered by Ameen Mohamed · 2025
         </div>
      </div>
   </section>
</template>
