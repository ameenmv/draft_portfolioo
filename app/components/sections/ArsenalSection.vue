<script setup lang="ts">
import { OSS_PROJECTS } from '~/data/portfolio';
</script>

<template>
   <section id="arsenal-section" class="act-section min-h-[200vh] flex items-center justify-center">
      <div class="px-6 max-w-4xl mx-auto w-full">
         <UiSectionHeader id="arsenal-header" label="Open Source" title="The Arsenal"
            subtitle="Tools and playbooks built with obsessive attention to developer experience." />

         <!-- Sa5er CLI Terminal -->
         <div id="arsenal-terminal" class="mb-12">
            <UiTerminalMockup title="sa5er — terminal">
               <template #header-right>
                  <a href="https://www.npmjs.com/package/sa5er-cli" target="_blank"
                     class="ml-auto text-pink-400/50 font-mono text-[10px] hover:text-pink-400 transition-colors">
                     npm i -g sa5er-cli
                  </a>
               </template>

               <div class="text-white/40"><span class="text-accent">❯</span> npm run build</div>
               <div class="mt-2 text-red-400/80">Error: Cannot find module './components/App'</div>
               <div class="mt-4">
                  <span class="text-pink-400 font-semibold">🔥 Sa5er says:</span>
               </div>
               <div class="mt-1.5 text-white/45 italic pl-4 border-l-2 border-pink-500/20">
                  "يا عم انت الكومبوننت مش موجود أساساً... 😤
                  <br />Check your import path. The file doesn't exist at
                  <span class="text-amber-400/80">./components/App</span>."
               </div>
               <div class="mt-3 text-accent/70">
                  💡 Suggested fix: Rename to <span class="text-white/60">./components/App.vue</span>
               </div>
               <div class="mt-4 pt-3 border-t border-white/[0.04] text-white/15 text-[11px]">
                  Architecture: Pre-loaded DB → Local Dynamic Cache → Gemini/Grok AI
               </div>
               <div class="mt-3 text-white/40">
                  <span class="text-accent">❯</span>
                  <span class="inline-block w-2 h-4 bg-white/50 animate-pulse ml-1" />
               </div>
            </UiTerminalMockup>
         </div>

         <!-- OSS Grid -->
         <div id="oss-grid" class="grid md:grid-cols-2 gap-4">
            <a v-for="oss in OSS_PROJECTS" :key="oss.name" :href="oss.href" target="_blank"
               class="oss-card group relative p-5 rounded-xl border border-white/[0.06] bg-white/[0.015] overflow-hidden hover:border-accent/25 transition-all duration-300">
               <!-- Hover glow -->
               <div
                  class="absolute -bottom-12 -right-12 w-32 h-32 rounded-full bg-accent/5 opacity-0 group-hover:opacity-100 blur-2xl transition-opacity duration-500" />

               <div class="relative">
                  <div class="flex items-start justify-between mb-3">
                     <div class="flex items-center gap-3">
                        <span class="text-2xl">{{ oss.icon }}</span>
                        <h4 class="text-white/80 font-semibold text-sm group-hover:text-accent transition-colors">
                           {{ oss.name }}
                        </h4>
                     </div>
                     <span class="text-white/15 text-xs font-mono shrink-0">↗</span>
                  </div>
                  <p class="text-white/22 text-xs leading-relaxed mb-3">{{ oss.desc }}</p>
                  <div class="flex items-center justify-between">
                     <div class="flex items-center gap-1.5 text-white/20 text-[10px] font-mono">
                        <span>❤️</span> {{ oss.reactions }} reactions
                     </div>
                     <span v-if="oss.installs" class="text-accent/40 font-mono text-[9px]">{{ oss.installs }}</span>
                  </div>
               </div>
            </a>
         </div>
      </div>
   </section>
</template>
