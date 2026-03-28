<script setup lang="ts">
import { PROJECTS } from '~/data/portfolio';
</script>

<template>
   <section id="projects-section" class="act-section min-h-[200vh] flex items-center justify-center">
      <div class="px-6 max-w-5xl mx-auto w-full">
         <UiSectionHeader id="projects-header" label="Production Work" title="Projects"
            subtitle="Real production applications — from fintech to real-time gaming." />

         <div id="projects-grid" class="grid md:grid-cols-2 gap-6">
            <UiProjectCard v-for="project in PROJECTS" :key="project.name" :project="project" class="project-card" />
         </div>
      </div>
   </section>
</template>
