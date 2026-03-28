<script setup lang="ts">
import { useRenderLoop } from '@tresjs/core';
import { MathUtils } from 'three';

const props = defineProps<{
  progress: number
}>()

const coreRef = ref()
const orbitRefs = ref<any[]>([])
const shieldRef = ref()

const { onLoop } = useRenderLoop()

onLoop(({ elapsed }) => {
  const p = props.progress

  // Central core — the "brain" of MV Hub
  if (coreRef.value) {
    coreRef.value.rotation.x = elapsed * 0.2
    coreRef.value.rotation.y = elapsed * 0.15 + p * Math.PI

    // Pulse scale with scroll
    const pulse = 1 + Math.sin(elapsed * 2) * 0.05
    const baseScale = MathUtils.lerp(0.3, 1, Math.min(p * 2, 1))
    coreRef.value.scale.setScalar(MathUtils.lerp(coreRef.value.scale.x, baseScale * pulse, 0.05))
  }

  // Shield / outer frame
  if (shieldRef.value) {
    shieldRef.value.rotation.z = elapsed * 0.08
    shieldRef.value.rotation.x = elapsed * 0.12
    const s = MathUtils.lerp(0, 1, Math.min(p * 1.5, 1))
    shieldRef.value.scale.setScalar(MathUtils.lerp(shieldRef.value.scale.x, s, 0.04))
  }
})
</script>

<template>
  <TresGroup>
    <!-- Core — Icosahedron representing the AI brain -->
    <TresMesh ref="coreRef" :position="[0, 0, 0]" :scale="0.3">
      <TresIcosahedronGeometry :args="[0.8, 2]" />
      <TresMeshStandardMaterial color="#f59e0b" :wireframe="true" :emissive="'#f59e0b'" :emissive-intensity="0.3"
        :opacity="0.9" :transparent="true" />
    </TresMesh>

    <!-- Inner glow sphere -->
    <TresMesh :position="[0, 0, 0]" :scale="0.5">
      <TresSphereGeometry :args="[0.5, 16, 16]" />
      <TresMeshStandardMaterial color="#f59e0b" :opacity="0.08" :transparent="true" />
    </TresMesh>

    <!-- Outer shield frame -->
    <TresMesh ref="shieldRef" :position="[0, 0, 0]" :scale="0">
      <TresIcosahedronGeometry :args="[1.6, 1]" />
      <TresMeshStandardMaterial color="#6366f1" :wireframe="true" :opacity="0.2" :transparent="true" />
    </TresMesh>

    <!-- Closed-Loop orbit rings -->
    <TresMesh :position="[0, 0, 0]" :rotation="[Math.PI / 6, 0, 0]">
      <TresRingGeometry :args="[2.0, 2.04, 64]" />
      <TresMeshStandardMaterial color="#00DC82" :opacity="0.35" :transparent="true" :side="2" />
    </TresMesh>

    <TresMesh :position="[0, 0, 0]" :rotation="[Math.PI / 2.5, Math.PI / 4, 0]">
      <TresRingGeometry :args="[2.3, 2.33, 64]" />
      <TresMeshStandardMaterial color="#ec4899" :opacity="0.25" :transparent="true" :side="2" />
    </TresMesh>

    <TresMesh :position="[0, 0, 0]" :rotation="[0, Math.PI / 3, Math.PI / 5]">
      <TresRingGeometry :args="[2.6, 2.63, 64]" />
      <TresMeshStandardMaterial color="#6366f1" :opacity="0.2" :transparent="true" :side="2" />
    </TresMesh>

    <!-- Data nodes orbiting — representing Plan/Code/Review/Learn -->
    <TresMesh v-for="(item, i) in [
      { pos: [2.0, 0.5, 0], color: '#00DC82' },
      { pos: [0, 2.0, 0.5], color: '#6366f1' },
      { pos: [-1.5, -1, 1], color: '#ec4899' },
      { pos: [1, -1.5, -1], color: '#f59e0b' },
    ]" :key="i" :position="item.pos" :scale="0.12">
      <TresSphereGeometry :args="[1, 8, 8]" />
      <TresMeshStandardMaterial :color="item.color" :emissive="item.color" :emissive-intensity="0.5" :opacity="0.8"
        :transparent="true" />
    </TresMesh>
  </TresGroup>
</template>
