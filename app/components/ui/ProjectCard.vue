<script setup lang="ts">
import type { Project } from '~/data/portfolio';

defineProps<{
   project: Project
}>()
</script>

<template>
   <div
      class="group relative p-6 rounded-2xl border border-white/[0.06] overflow-hidden transition-all duration-500 hover:border-white/[0.15] hover:-translate-y-1">
      <!-- Gradient background -->
      <div class="absolute inset-0 bg-gradient-to-br opacity-60 group-hover:opacity-100 transition-opacity duration-500"
         :class="project.gradient" />

      <!-- Noise overlay -->
      <div
         class="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48ZmlsdGVyIGlkPSJhIj48ZmVUdXJidWxlbmNlIHR5cGU9ImZyYWN0YWxOb2lzZSIgYmFzZUZyZXF1ZW5jeT0iLjc1IiBzdGl0Y2hUaWxlcz0ic3RpdGNoIi8+PC9maWx0ZXI+PHJlY3Qgd2lkdGg9IjMwMCIgaGVpZ2h0PSIzMDAiIGZpbHRlcj0idXJsKCNhKSIgb3BhY2l0eT0iLjA1Ii8+PC9zdmc+')] opacity-40 pointer-events-none" />

      <!-- Content -->
      <div class="relative">
         <div class="flex items-start justify-between mb-3">
            <div>
               <h3 class="text-lg font-bold text-white/90 group-hover:text-white transition-colors">
                  {{ project.name }}
               </h3>
               <p class="text-accent/60 font-mono text-[11px] tracking-wider uppercase mt-0.5">
                  {{ project.tagline }}
               </p>
            </div>
            <a v-if="project.github" :href="project.github" target="_blank"
               class="shrink-0 w-8 h-8 rounded-lg border border-white/[0.08] bg-white/[0.03] flex items-center justify-center text-white/25 hover:text-accent hover:border-accent/30 transition-all text-xs">
               ↗
            </a>
         </div>

         <p class="text-white/28 text-sm leading-relaxed mb-5">{{ project.desc }}</p>

         <div class="flex flex-wrap gap-1.5">
            <span v-for="t in project.tech" :key="t"
               class="px-2 py-0.5 rounded-full border border-white/[0.06] bg-black/20 text-white/35 font-mono text-[9px] tracking-wider uppercase">
               {{ t }}
            </span>
         </div>
      </div>
   </div>
</template>
