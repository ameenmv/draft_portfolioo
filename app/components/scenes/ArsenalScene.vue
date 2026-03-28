<script setup lang="ts">
import { useRenderLoop } from '@tresjs/core';
import { MathUtils } from 'three';

const props = defineProps<{
  progress: number
}>()

const mainRef = ref()
const cubeRefs = ref<any[]>([])
const bracketLRef = ref()
const bracketRRef = ref()

const { onLoop } = useRenderLoop()

onLoop(({ elapsed }) => {
  const p = props.progress

  // Main terminal block
  if (mainRef.value) {
    mainRef.value.rotation.y = MathUtils.lerp(mainRef.value.rotation.y, p * Math.PI * 0.5 + Math.sin(elapsed * 0.5) * 0.1, 0.05)
    mainRef.value.rotation.x = MathUtils.lerp(mainRef.value.rotation.x, Math.sin(elapsed * 0.3) * 0.05, 0.04)

    const s = MathUtils.lerp(0.5, 1, Math.min(p * 2, 1))
    mainRef.value.scale.setScalar(MathUtils.lerp(mainRef.value.scale.x, s, 0.05))
  }

  // Code bracket indicators
  if (bracketLRef.value) {
    const x = MathUtils.lerp(-2.5, -1.5, Math.min(p * 2, 1))
    bracketLRef.value.position.x = MathUtils.lerp(bracketLRef.value.position.x, x, 0.04)
    bracketLRef.value.rotation.z = elapsed * 0.2
  }

  if (bracketRRef.value) {
    const x = MathUtils.lerp(2.5, 1.5, Math.min(p * 2, 1))
    bracketRRef.value.position.x = MathUtils.lerp(bracketRRef.value.position.x, x, 0.04)
    bracketRRef.value.rotation.z = -elapsed * 0.2
  }
})
</script>

<template>
  <TresGroup>
    <!-- Main terminal block — represents the CLI -->
    <TresMesh ref="mainRef" :position="[0, 0, 0]" :scale="0.5">
      <TresBoxGeometry :args="[2, 1.2, 0.1]" />
      <TresMeshStandardMaterial color="#1a1a2e" :opacity="0.7" :transparent="true" :emissive="'#ec4899'"
        :emissive-intensity="0.05" />
    </TresMesh>

    <!-- Terminal cursor blink effect -->
    <TresMesh :position="[0, 0, 0.1]" :scale="0.5">
      <TresBoxGeometry :args="[0.08, 0.3, 0.01]" />
      <TresMeshStandardMaterial color="#ec4899" :emissive="'#ec4899'" :emissive-intensity="0.8" :opacity="0.9"
        :transparent="true" />
    </TresMesh>

    <!-- Left bracket < -->
    <TresMesh ref="bracketLRef" :position="[-2.5, 0, 0]">
      <TresTetrahedronGeometry :args="[0.3, 0]" />
      <TresMeshStandardMaterial color="#ec4899" :wireframe="true" :emissive="'#ec4899'" :emissive-intensity="0.3"
        :opacity="0.7" :transparent="true" />
    </TresMesh>

    <!-- Right bracket > -->
    <TresMesh ref="bracketRRef" :position="[2.5, 0, 0]">
      <TresTetrahedronGeometry :args="[0.3, 0]" />
      <TresMeshStandardMaterial color="#00DC82" :wireframe="true" :emissive="'#00DC82'" :emissive-intensity="0.3"
        :opacity="0.7" :transparent="true" />
    </TresMesh>

    <!-- Code particles — scattered around like floating code -->
    <TresMesh v-for="i in 15" :key="i" :position="[
      Math.sin(i * 0.8) * 3,
      Math.cos(i * 1.2) * 2,
      Math.sin(i * 0.4) * 1.5 - 1
    ]" :scale="[0.15, 0.02, 0.02]">
      <TresBoxGeometry :args="[1, 1, 1]" />
      <TresMeshStandardMaterial :color="i % 2 === 0 ? '#ec4899' : '#00DC82'"
        :emissive="i % 2 === 0 ? '#ec4899' : '#00DC82'" :emissive-intensity="0.4" :opacity="0.5" :transparent="true" />
    </TresMesh>
  </TresGroup>
</template>
