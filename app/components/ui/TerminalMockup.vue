<script setup lang="ts">
defineProps<{
   title?: string
   command?: string
}>()
</script>

<template>
   <div class="rounded-2xl border border-white/[0.08] bg-[#0a0e14] overflow-hidden shadow-2xl shadow-black/60">
      <!-- Terminal chrome -->
      <div class="flex items-center gap-2 px-4 py-3 border-b border-white/[0.06] bg-white/[0.015]">
         <div class="flex gap-1.5">
            <div class="w-3 h-3 rounded-full bg-[#ff5f57]" />
            <div class="w-3 h-3 rounded-full bg-[#ffbd2e]" />
            <div class="w-3 h-3 rounded-full bg-[#28c940]" />
         </div>
         <span class="ml-3 text-white/25 font-mono text-xs">{{ title || 'terminal' }}</span>
         <slot name="header-right" />
      </div>

      <!-- Terminal body -->
      <div class="p-5 font-mono text-sm leading-relaxed">
         <slot />
      </div>
   </div>
</template>
