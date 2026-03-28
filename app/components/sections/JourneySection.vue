<script setup lang="ts">
import { EXPERIENCE } from '~/data/portfolio';
</script>

<template>
   <section id="journey-section" class="act-section min-h-[200vh] flex items-center justify-center">
      <div class="px-6 max-w-4xl mx-auto w-full">
         <UiSectionHeader id="journey-header" label="Act II" title="The Journey"
            subtitle="From ITI foundations to production engineering at neop." />

         <div id="journey-cards" class="space-y-6">
            <UiExperienceCard v-for="(exp, i) in EXPERIENCE" :key="i" :exp="exp" class="journey-card" />
         </div>
      </div>
   </section>
</template>
