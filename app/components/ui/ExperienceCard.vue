<script setup lang="ts">
import type { Experience } from '~/data/portfolio';

defineProps<{
   exp: Experience
}>()
</script>

<template>
   <div
      class="group relative p-6 md:p-8 rounded-2xl border border-white/[0.06] bg-white/[0.015] backdrop-blur-sm transition-all duration-500 overflow-hidden"
      :class="{
         'hover:border-indigo-500/30': exp.color === 'indigo',
         'hover:border-amber-500/30': exp.color === 'amber',
         'hover:border-emerald-500/30': exp.color === 'emerald',
      }">
      <!-- Subtle glow on hover -->
      <div
         class="absolute -top-24 -right-24 w-48 h-48 rounded-full opacity-0 group-hover:opacity-100 blur-3xl transition-opacity duration-700 pointer-events-none"
         :class="{
            'bg-indigo-500/10': exp.color === 'indigo',
            'bg-amber-500/10': exp.color === 'amber',
            'bg-emerald-500/10': exp.color === 'emerald',
         }" />

      <!-- Header -->
      <div class="relative flex flex-col md:flex-row md:items-center justify-between gap-4 mb-5">
         <div>
            <h3 class="text-lg font-semibold text-white/90 transition-colors duration-300" :class="{
               'group-hover:text-indigo-400': exp.color === 'indigo',
               'group-hover:text-amber-400': exp.color === 'amber',
               'group-hover:text-emerald-400': exp.color === 'emerald',
            }">
               {{ exp.role }}
            </h3>
            <p class="font-mono text-sm mt-0.5" :class="{
               'text-indigo-400/70': exp.color === 'indigo',
               'text-amber-400/70': exp.color === 'amber',
               'text-emerald-400/70': exp.color === 'emerald',
            }">
               {{ exp.company }}
            </p>
         </div>
         <div class="flex items-center gap-3 shrink-0">
            <span class="text-white/18 font-mono text-[11px]">{{ exp.period }}</span>
            <span class="font-mono text-[10px] tracking-wider px-2.5 py-1 rounded-full border" :class="{
               'text-indigo-400/60 border-indigo-500/20 bg-indigo-500/5': exp.color === 'indigo',
               'text-amber-400/60 border-amber-500/20 bg-amber-500/5': exp.color === 'amber',
               'text-emerald-400/60 border-emerald-500/20 bg-emerald-500/5': exp.color === 'emerald',
            }">
               {{ exp.tag }}
            </span>
         </div>
      </div>

      <!-- Bullet points -->
      <ul class="relative space-y-2">
         <li v-for="(bullet, i) in exp.bullets" :key="i" class="flex gap-3 text-white/28 text-sm leading-relaxed">
            <span class="shrink-0 mt-1.5 w-1 h-1 rounded-full" :class="{
               'bg-indigo-500/40': exp.color === 'indigo',
               'bg-amber-500/40': exp.color === 'amber',
               'bg-emerald-500/40': exp.color === 'emerald',
            }" />
            {{ bullet }}
         </li>
      </ul>
   </div>
</template>
