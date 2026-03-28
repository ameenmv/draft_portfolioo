<script setup lang="ts">
const isLoaded = ref(false)
const progress = ref(0)

onMounted(() => {
   // Simulate loading progress
   const interval = setInterval(() => {
      progress.value += Math.random() * 15
      if (progress.value >= 100) {
         progress.value = 100
         clearInterval(interval)
         setTimeout(() => {
            isLoaded.value = true
         }, 400)
      }
   }, 150)
})
</script>

<template>
   <Transition enter-active-class="transition-opacity duration-700 ease-out"
      leave-active-class="transition-all duration-700 ease-in" leave-to-class="opacity-0 scale-[1.02]">
      <div v-if="!isLoaded" class="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-black">
         <!-- Logo / Name -->
         <div class="mb-12 text-center">
            <h1 class="text-3xl md:text-4xl font-bold tracking-[-0.03em] text-white/90 mb-2">
               <span class="text-accent">M</span>V
            </h1>
            <p class="text-white/20 font-mono text-[10px] tracking-[0.5em] uppercase">
               Loading Experience
            </p>
         </div>

         <!-- Progress bar -->
         <div class="w-48 h-px bg-white/10 rounded-full overflow-hidden">
            <div class="h-full bg-accent rounded-full transition-all duration-300 ease-out"
               :style="{ width: `${progress}%` }" />
         </div>

         <!-- Percentage -->
         <p class="mt-4 font-mono text-[11px] text-white/30 tabular-nums">
            {{ Math.round(progress) }}%
         </p>
      </div>
   </Transition>
</template>
