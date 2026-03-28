<script setup lang="ts">
import { useDirectorStore } from '~/stores/director'

const director = useDirectorStore()

// Device capability detection for performance tiering
const { dpr } = useDeviceCapability()

// Camera lerp — smooth transitions between acts
const { cameraRef } = useCameraLerp()

// Active scenes from Director
const activeScenes = computed(() => director.activeScenes)
</script>

<template>
  <div class="app-root">
    <!-- Loading Screen -->
    <UiLoadingScreen />
    <!-- ═══════════════════════════════════════════════════ -->
    <!-- WEBGL LAYER — Fixed canvas behind everything       -->
    <!-- ═══════════════════════════════════════════════════ -->
    <ClientOnly>
      <div class="canvas-layer">
        <TresCanvas clear-color="#000000" :antialias="true" power-preference="high-performance" window-size>
          <!-- Global Camera -->
          <TresPerspectiveCamera ref="cameraRef" :position="[0, 0, 5]" :fov="45" :near="0.1" :far="1000" />

          <!-- Global Lighting -->
          <TresAmbientLight :intensity="0.3" />
          <TresDirectionalLight :position="[5, 10, 7]" :intensity="1" color="#ffffff" />

          <!-- 3D Scenes — Conditionally rendered by the Director -->
          <ScenesHeroScene v-if="activeScenes.has('hero')" :progress="director.scrollProgress.hero" />
          <ScenesJourneyScene v-if="activeScenes.has('journey')" :progress="director.scrollProgress.journey" />
          <ScenesMasterpieceScene v-if="activeScenes.has('masterpiece')"
            :progress="director.scrollProgress.masterpiece" />
          <ScenesArsenalScene v-if="activeScenes.has('arsenal')" :progress="director.scrollProgress.arsenal" />
        </TresCanvas>
      </div>
    </ClientOnly>

    <!-- ═══════════════════════════════════════════════════ -->
    <!-- DOM LAYER — Scrollable content on top               -->
    <!-- ═══════════════════════════════════════════════════ -->
    <div class="dom-layer">
      <NuxtPage />
    </div>
  </div>
</template>

<style>
/* ── Dual-Layer Architecture ── */
.canvas-layer {
  position: fixed;
  inset: 0;
  z-index: -1;
  width: 100vw;
  height: 100vh;
  pointer-events: none;
}

.dom-layer {
  position: relative;
  z-index: 10;
}

/* All DOM sections must be transparent so the 3D canvas shows through */
.dom-layer section {
  background: transparent;
}
</style>
