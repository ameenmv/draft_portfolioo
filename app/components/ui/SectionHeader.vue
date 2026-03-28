<script setup lang="ts">
defineProps<{
   label?: string
   title: string
   subtitle?: string
}>()
</script>

<template>
   <div class="text-center mb-16">
      <span v-if="label" class="font-mono text-[10px] tracking-[0.4em] uppercase text-accent/50 block mb-3">
         {{ label }}
      </span>
      <h2 class="text-5xl md:text-7xl font-bold tracking-[-0.03em] text-white/90 mb-4">
         <slot>{{ title }}</slot>
      </h2>
      <p v-if="subtitle" class="text-white/30 text-base max-w-lg mx-auto leading-relaxed">
         {{ subtitle }}
      </p>
   </div>
</template>
