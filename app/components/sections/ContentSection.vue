<script setup lang="ts">
import { CONTENT } from '~/data/portfolio';
</script>

<template>
   <section id="content-section" class="act-section min-h-[150vh] flex items-center justify-center">
      <div class="px-6 max-w-4xl mx-auto w-full">
         <UiSectionHeader id="content-header" label="Technical Content" title="YouTube & Thought Leadership"
            subtitle="Creating educational content on Vue.js/Nuxt.js, software engineering principles, and AI-accelerated development." />

         <div id="content-grid" class="grid md:grid-cols-3 gap-4 mb-12">
            <div v-for="video in CONTENT" :key="video.title"
               class="content-card group p-5 rounded-xl border border-white/[0.06] bg-white/[0.015] hover:border-red-500/20 transition-all duration-300">
               <div class="text-2xl mb-3 group-hover:scale-110 transition-transform">{{ video.icon }}</div>
               <h4 class="text-white/80 font-semibold text-sm mb-2 group-hover:text-white transition-colors">
                  {{ video.title }}
               </h4>
               <p class="text-white/22 text-xs leading-relaxed mb-3">{{ video.desc }}</p>
               <span class="text-white/15 font-mono text-[10px]">{{ video.views }}</span>
            </div>
         </div>

         <!-- Topic pills -->
         <div class="text-center">
            <p class="text-white/18 font-mono text-xs mb-4">
               Posts collectively reached
               <span class="text-white/50 font-semibold">20,000+</span> impressions
            </p>
            <div class="flex flex-wrap justify-center gap-2">
               <span v-for="topic in [
                  '🔥 Web Performance',
                  '🧠 AI-Driven Dev',
                  '🏗️ Clean Architecture',
                  '📦 API Design Patterns',
                  '⚡ Vue.js Optimization',
                  '🎯 Premature Abstraction',
               ]" :key="topic"
                  class="px-3 py-1 rounded-full border border-white/[0.06] bg-white/[0.02] text-white/25 font-mono text-[10px] tracking-wider">
                  {{ topic }}
               </span>
            </div>
         </div>
      </div>
   </section>
</template>
