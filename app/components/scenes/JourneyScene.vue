<script setup lang="ts">
import { useRenderLoop } from '@tresjs/core';
import { MathUtils } from 'three';

const props = defineProps<{
  progress: number
}>()

const groupRef = ref()
const node1Ref = ref()
const node2Ref = ref()
const node3Ref = ref()
const lineRef = ref()

const { onLoop } = useRenderLoop()

onLoop(({ elapsed }) => {
  const p = props.progress

  // Entire group shifts horizontally based on scroll
  if (groupRef.value) {
    groupRef.value.position.x = MathUtils.lerp(groupRef.value.position.x, (p - 0.5) * -4, 0.04)
    groupRef.value.rotation.y = MathUtils.lerp(groupRef.value.rotation.y, p * 0.3, 0.03)
  }

  // Timeline nodes — each appears at different progress thresholds
  if (node1Ref.value) {
    const s = p > 0.15 ? 1 : 0
    node1Ref.value.scale.setScalar(MathUtils.lerp(node1Ref.value.scale.x, s, 0.06))
    node1Ref.value.rotation.y = elapsed * 0.5
  }

  if (node2Ref.value) {
    const s = p > 0.4 ? 1 : 0
    node2Ref.value.scale.setScalar(MathUtils.lerp(node2Ref.value.scale.x, s, 0.06))
    node2Ref.value.rotation.y = elapsed * 0.4 + Math.PI / 3
  }

  if (node3Ref.value) {
    const s = p > 0.65 ? 1 : 0
    node3Ref.value.scale.setScalar(MathUtils.lerp(node3Ref.value.scale.x, s, 0.06))
    node3Ref.value.rotation.y = elapsed * 0.6 + Math.PI / 6
  }

  // Connection line pulses
  if (lineRef.value) {
    lineRef.value.rotation.z = elapsed * 0.1
    const opacity = MathUtils.lerp(0.1, 0.5, p)
    if (lineRef.value.material) {
      lineRef.value.material.opacity = opacity
    }
  }
})
</script>

<template>
  <TresGroup ref="groupRef">
    <!-- Node 1: neop — Torus Knot -->
    <TresMesh ref="node1Ref" :position="[-2.5, 0, 0]" :scale="0">
      <TresTorusKnotGeometry :args="[0.5, 0.15, 128, 16]" />
      <TresMeshStandardMaterial color="#6366f1" :wireframe="true" :emissive="'#6366f1'" :emissive-intensity="0.2"
        :opacity="0.85" :transparent="true" />
    </TresMesh>

    <!-- Node 2: Azzrk — Octahedron -->
    <TresMesh ref="node2Ref" :position="[0, 0.5, 0]" :scale="0">
      <TresOctahedronGeometry :args="[0.6, 2]" />
      <TresMeshStandardMaterial color="#f59e0b" :wireframe="true" :emissive="'#f59e0b'" :emissive-intensity="0.2"
        :opacity="0.85" :transparent="true" />
    </TresMesh>

    <!-- Node 3: ITI — Dodecahedron -->
    <TresMesh ref="node3Ref" :position="[2.5, -0.3, 0]" :scale="0">
      <TresDodecahedronGeometry :args="[0.5, 1]" />
      <TresMeshStandardMaterial color="#00DC82" :wireframe="true" :emissive="'#00DC82'" :emissive-intensity="0.2"
        :opacity="0.85" :transparent="true" />
    </TresMesh>

    <!-- Connection line (horizontal bar) -->
    <TresMesh ref="lineRef" :position="[0, 0, -0.5]">
      <TresBoxGeometry :args="[6, 0.01, 0.01]" />
      <TresMeshStandardMaterial color="#ffffff" :opacity="0.15" :transparent="true" />
    </TresMesh>

    <!-- Floating dots along the timeline -->
    <TresMesh v-for="i in 12" :key="i" :position="[(i - 6) * 0.9, Math.sin(i) * 0.3, -0.3]" :scale="0.03">
      <TresSphereGeometry :args="[1, 8, 8]" />
      <TresMeshStandardMaterial color="#ffffff" :opacity="0.3" :transparent="true" />
    </TresMesh>
  </TresGroup>
</template>
