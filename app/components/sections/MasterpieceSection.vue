<script setup lang="ts">
import { MVHUB } from '~/data/portfolio';
</script>

<template>
   <section id="masterpiece-section" class="act-section min-h-[200vh] flex items-center justify-center">
      <div class="px-6 max-w-4xl mx-auto w-full">
         <div id="masterpiece-header" class="text-center mb-16">
            <span class="font-mono text-[10px] tracking-[0.4em] uppercase text-accent/50 block mb-3">
               Act III — The Masterpiece
            </span>
            <h2 class="text-5xl md:text-7xl font-bold tracking-[-0.03em] text-white/90 mb-3">MV Hub</h2>
            <p class="text-amber-400/70 font-mono text-sm mb-6">{{ MVHUB.tagline }}</p>
            <p class="text-white/30 text-base max-w-lg mx-auto leading-relaxed">{{ MVHUB.desc }}</p>
         </div>

         <!-- Closed Loop -->
         <div id="loop-grid" class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            <div v-for="(step, i) in MVHUB.loop" :key="i"
               class="loop-item group p-5 rounded-xl border border-white/[0.06] bg-white/[0.015] text-center hover:border-accent/20 transition-all duration-300">
               <div class="text-3xl mb-3 group-hover:scale-110 transition-transform">{{ step.icon }}</div>
               <h4 class="text-white/80 font-semibold text-sm mb-1">{{ step.label }}</h4>
               <p class="text-white/22 text-xs leading-relaxed">{{ step.desc }}</p>
            </div>
         </div>

         <!-- Features -->
         <div id="features-grid" class="grid md:grid-cols-3 gap-4">
            <div v-for="feature in MVHUB.features" :key="feature.title"
               class="feature-card group p-5 rounded-xl border border-white/[0.06] bg-white/[0.015] hover:border-white/[0.12] transition-all duration-300">
               <h4 class="text-white/70 font-semibold text-sm mb-2 group-hover:text-accent transition-colors">
                  {{ feature.title }}
               </h4>
               <p class="text-white/22 text-xs leading-relaxed">{{ feature.desc }}</p>
            </div>
         </div>
      </div>
   </section>
</template>
