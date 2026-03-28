<script setup lang="ts">
import { useRenderLoop } from '@tresjs/core';
import { MathUtils } from 'three';

const props = defineProps<{
  progress: number
}>()

// ── Refs for animated meshes ──
const mainMeshRef = ref()
const ring1Ref = ref()
const ring2Ref = ref()
const ring3Ref = ref()

const { onLoop } = useRenderLoop()

onLoop(({ elapsed }) => {
  const p = props.progress

  // Main icosahedron — rotates and scales with scroll
  if (mainMeshRef.value) {
    const mesh = mainMeshRef.value

    // Scroll-driven rotation
    mesh.rotation.x = MathUtils.lerp(mesh.rotation.x, p * Math.PI * 0.5, 0.06)
    mesh.rotation.y = MathUtils.lerp(mesh.rotation.y, p * Math.PI * 2 + elapsed * 0.3, 0.06)

    // Scale: starts big, compresses as user scrolls away
    const targetScale = MathUtils.lerp(1.2, 0.4, p)
    mesh.scale.setScalar(MathUtils.lerp(mesh.scale.x, targetScale, 0.05))

    // Vertical drift based on progress
    mesh.position.y = MathUtils.lerp(mesh.position.y, p * -2, 0.04)
  }

  // Orbiting rings — each at different speeds and axes
  if (ring1Ref.value) {
    ring1Ref.value.rotation.x = elapsed * 0.5 + p * Math.PI
    ring1Ref.value.rotation.z = elapsed * 0.2
    const s = MathUtils.lerp(1, 0.3, p)
    ring1Ref.value.scale.setScalar(MathUtils.lerp(ring1Ref.value.scale.x, s, 0.04))
  }

  if (ring2Ref.value) {
    ring2Ref.value.rotation.y = elapsed * 0.4 + p * Math.PI * 1.5
    ring2Ref.value.rotation.x = elapsed * 0.15
    const s = MathUtils.lerp(1, 0.3, p)
    ring2Ref.value.scale.setScalar(MathUtils.lerp(ring2Ref.value.scale.x, s, 0.04))
  }

  if (ring3Ref.value) {
    ring3Ref.value.rotation.z = elapsed * 0.3 + p * Math.PI * 0.8
    ring3Ref.value.rotation.y = elapsed * 0.25
    const s = MathUtils.lerp(1, 0.3, p)
    ring3Ref.value.scale.setScalar(MathUtils.lerp(ring3Ref.value.scale.x, s, 0.04))
  }
})
</script>

<template>
  <TresGroup>
    <!-- Core Icosahedron — "Order" -->
    <TresMesh ref="mainMeshRef" :position="[0, 0, 0]">
      <TresIcosahedronGeometry :args="[1, 3]" />
      <TresMeshStandardMaterial color="#00DC82" :wireframe="true" :opacity="0.9" :transparent="true"
        :emissive="'#00DC82'" :emissive-intensity="0.15" />
    </TresMesh>

    <!-- Ring 1 — XY orbit -->
    <TresMesh ref="ring1Ref" :position="[0, 0, 0]">
      <TresRingGeometry :args="[1.8, 1.85, 64]" />
      <TresMeshStandardMaterial color="#6366f1" :opacity="0.4" :transparent="true" :side="2" />
    </TresMesh>

    <!-- Ring 2 — tilted orbit -->
    <TresMesh ref="ring2Ref" :position="[0, 0, 0]" :rotation="[Math.PI / 3, 0, 0]">
      <TresRingGeometry :args="[2.2, 2.25, 64]" />
      <TresMeshStandardMaterial color="#f59e0b" :opacity="0.3" :transparent="true" :side="2" />
    </TresMesh>

    <!-- Ring 3 — perpendicular orbit -->
    <TresMesh ref="ring3Ref" :position="[0, 0, 0]" :rotation="[0, Math.PI / 2, Math.PI / 4]">
      <TresRingGeometry :args="[2.6, 2.64, 64]" />
      <TresMeshStandardMaterial color="#ec4899" :opacity="0.25" :transparent="true" :side="2" />
    </TresMesh>

    <!-- Small floating particles (static cubes scattered) -->
    <TresMesh v-for="i in 20" :key="i" :position="[
      Math.sin(i * 1.1) * 3.5,
      Math.cos(i * 0.7) * 3,
      Math.sin(i * 0.5) * 2 - 1
    ]" :scale="0.04">
      <TresBoxGeometry :args="[1, 1, 1]" />
      <TresMeshStandardMaterial :color="i % 3 === 0 ? '#00DC82' : i % 3 === 1 ? '#6366f1' : '#f59e0b'" :opacity="0.6"
        :transparent="true" />
    </TresMesh>
  </TresGroup>
</template>
