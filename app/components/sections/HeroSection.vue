<script setup lang="ts">
import { HERO, STATS } from '~/data/portfolio';
</script>

<template>
   <section id="hero-section" class="act-section min-h-[200vh] flex items-center justify-center">
      <div class="hero-content text-center px-6 max-w-5xl mx-auto">
         <!-- Status badge -->
         <div
            class="hero-anim mb-6 inline-flex items-center gap-2.5 px-5 py-2 rounded-full border border-white/[0.08] bg-white/[0.02] backdrop-blur-sm">
            <span class="w-2 h-2 rounded-full bg-accent animate-pulse shadow-[0_0_8px_rgba(0,220,130,0.6)]" />
            <span class="text-white/60 font-mono text-[11px] tracking-[0.35em] uppercase">Available for work</span>
         </div>

         <!-- Name -->
         <h1 class="hero-anim text-6xl md:text-8xl lg:text-[7rem] font-extrabold tracking-[-0.04em] leading-[0.9] mb-6">
            <span class="block text-white/90">{{ HERO.name.first }}</span>
            <span
               class="block bg-gradient-to-r from-accent via-emerald-300 to-accent-light bg-clip-text text-transparent">
               {{ HERO.name.last }}
            </span>
         </h1>

         <!-- Title -->
         <p class="hero-anim text-white/40 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed font-light mb-2">
            <span class="text-white/70 font-medium">{{ HERO.title }}</span> &amp;
            <span class="text-white/70 font-medium">{{ HERO.subtitle }}</span>
            <span class="text-indigo-400/80 ml-1">@{{ HERO.company.name }}</span>
         </p>

         <!-- Roles -->
         <div class="hero-anim flex flex-wrap justify-center gap-x-4 gap-y-1 text-white/20 text-[11px] font-mono mb-8">
            <span v-for="role in HERO.roles" :key="role" class="flex items-center gap-1.5">
               <span class="w-1 h-1 rounded-full bg-accent/40" />
               {{ role }}
            </span>
         </div>

         <!-- Skills cloud -->
         <div class="hero-anim flex flex-wrap justify-center gap-2 mb-10">
            <span v-for="tech in HERO.skills" :key="tech"
               class="px-3 py-1 rounded-full border border-white/[0.06] bg-white/[0.02] text-white/35 font-mono text-[10px] tracking-wider uppercase hover:border-accent/30 hover:text-accent/60 transition-all duration-300 cursor-default">
               {{ tech }}
            </span>
         </div>

         <!-- Stats bar -->
         <div class="hero-anim grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto mb-16">
            <div v-for="stat in STATS" :key="stat.label" class="text-center group cursor-default">
               <div class="text-xl mb-0.5">{{ stat.icon }}</div>
               <div
                  class="text-accent font-bold text-xl md:text-2xl tracking-tight group-hover:scale-105 transition-transform">
                  {{ stat.value }}
               </div>
               <div class="text-white/20 text-[10px] font-mono uppercase tracking-wider mt-1">{{ stat.label }}</div>
            </div>
         </div>

         <!-- Scroll indicator -->
         <div class="hero-anim flex flex-col items-center gap-3 text-white/20">
            <span class="font-mono text-[10px] tracking-[0.4em] uppercase">Scroll to explore</span>
            <div class="w-px h-16 bg-gradient-to-b from-white/20 via-accent/20 to-transparent" />
         </div>
      </div>
   </section>
</template>
