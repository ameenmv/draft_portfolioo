# 🏗️ Architecture — Cinematic 3D Portfolio

> **Version:** 0.1.0 — Foundation Draft
> **Stack:** Nuxt 4 · TresJS · GSAP ScrollTrigger · Lenis · Tailwind CSS
> **Target:** 60+ FPS on desktop, graceful degradation on mobile

---

## Table of Contents

- [1. The Global Canvas Architecture](#1-the-global-canvas-architecture)
- [2. The Scroll-to-3D Pipeline](#2-the-scroll-to-3d-pipeline)
- [3. State Management — The Director](#3-state-management--the-director)
- [4. Component Structure — DOM/3D Pairing](#4-component-structure--dom3d-pairing)
- [5. Performance & Optimization Limits](#5-performance--optimization-limits)
- [6. Mobile Strategy](#6-mobile-strategy)

---

## 1. The Global Canvas Architecture

The entire portfolio operates on a **single-canvas, dual-layer** model. The 3D world lives in one persistent WebGL context, while the DOM narrative scrolls transparently above it.

### The Dual-Layer Stack

```
┌──────────────────────────────────────────────────┐
│                    VIEWPORT                      │
│                                                  │
│   ┌──────────────────────────────────────────┐   │
│   │  z-index: 10  ·  DOM LAYER               │   │
│   │  ┌──────────────────────────────────────┐ │   │
│   │  │ <NuxtPage />                         │ │   │
│   │  │  · HeroSection.vue                   │ │   │
│   │  │  · JourneySection.vue                │ │   │
│   │  │  · MasterpieceSection.vue            │ │   │
│   │  │  · ArsenalSection.vue                │ │   │
│   │  │  · ContactSection.vue                │ │   │
│   │  │                                      │ │   │
│   │  │  background: transparent             │ │   │
│   │  │  pointer-events: auto (on UI only)   │ │   │
│   │  └──────────────────────────────────────┘ │   │
│   └──────────────────────────────────────────────┘│
│                                                  │
│   ┌──────────────────────────────────────────┐   │
│   │  z-index: -1  ·  WEBGL LAYER            │   │
│   │  ┌──────────────────────────────────────┐ │   │
│   │  │ <TresCanvas />                       │ │   │
│   │  │  · position: fixed                   │ │   │
│   │  │  · inset: 0                          │ │   │
│   │  │  · width: 100vw / height: 100vh      │ │   │
│   │  │                                      │ │   │
│   │  │  Contains ALL 3D scenes              │ │   │
│   │  │  ONE shared camera                   │ │   │
│   │  │  ONE shared renderer                 │ │   │
│   │  └──────────────────────────────────────┘ │   │
│   └──────────────────────────────────────────────┘│
└──────────────────────────────────────────────────┘
```

### Why a Single Global Canvas?

| Approach | Pros | Cons |
|----------|------|------|
| **Multiple `<TresCanvas>`** per section | Easy isolation | Multiple WebGL contexts = GPU memory explosion, context limit (usually 8–16 per page), impossible to share resources |
| **Single Global `<TresCanvas>` ✅** | One context, shared renderer, shared GPU memory, seamless camera transitions | Requires a "Director" to manage scene activation |

The single-canvas approach is **non-negotiable** for an Awwwards-grade experience. Multiple canvases cause context thrashing, frame drops, and memory leaks.

### Implementation in `app.vue`

```vue
<!-- app.vue -->
<template>
  <div class="app-root">
    <!-- WEBGL LAYER — Fixed, behind everything -->
    <div class="canvas-layer">
      <TresCanvas
        v-bind="canvasConfig"
        window-size
      >
        <TresPerspectiveCamera
          :position="cameraPosition"
          :look-at="cameraTarget"
        />

        <!-- Scene components conditionally render based on Director state -->
        <HeroScene      v-if="activeScenes.has('hero')" />
        <JourneyScene   v-if="activeScenes.has('journey')" />
        <MasterpieceScene v-if="activeScenes.has('masterpiece')" />
        <ArsenalScene   v-if="activeScenes.has('arsenal')" />

        <!-- Shared environment -->
        <GlobalLighting />
        <GlobalParticles />
      </TresCanvas>
    </div>

    <!-- DOM LAYER — Scrollable content on top -->
    <div class="dom-layer">
      <NuxtPage />
    </div>
  </div>
</template>

<script setup lang="ts">
const { canvasConfig, cameraPosition, cameraTarget, activeScenes } = useDirector()
</script>

<style>
.canvas-layer {
  position: fixed;
  inset: 0;
  z-index: -1;
  pointer-events: none;
}

.dom-layer {
  position: relative;
  z-index: 10;
  pointer-events: auto;
}

/* Ensure all DOM sections are transparent */
.dom-layer section {
  background: transparent;
}
</style>
```

> **Critical Rule:** The `<TresCanvas>` is mounted **once** on app load and is **never** unmounted. The canvas persists across the entire user session. Individual 3D scenes within it are toggled by the Director.

---

## 2. The Scroll-to-3D Pipeline

This is the core engineering challenge: translating DOM scroll progress into precise 3D camera and object animations without frame drops.

### The Pipeline Flow

```mermaid
flowchart LR
    A["🖱️ User Scroll"] --> B["Lenis\n(Smooth Scroll)"]
    B --> C["GSAP ScrollTrigger\n(Progress Calculation)"]
    C --> D["Reactive Refs\n(Vue / Pinia)"]
    D --> E["TresJS useRenderLoop\n(Frame Sync)"]
    E --> F["🎬 Camera & Object\nAnimation"]
```

### Step 1 — Lenis Initialization

Lenis hijacks the native scroll to produce a smooth, interpolated scroll value. It **must** be connected to GSAP's ticker so that ScrollTrigger reads the correct scroll position.

```ts
// composables/useSmoothScroll.ts
import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function useSmoothScroll() {
  const lenis = ref<Lenis | null>(null)

  onMounted(() => {
    lenis.value = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true,
    })

    // 🔑 CRITICAL BRIDGE: Connect Lenis to GSAP's ticker
    lenis.value.on('scroll', ScrollTrigger.update)

    gsap.ticker.add((time) => {
      lenis.value?.raf(time * 1000)
    })

    gsap.ticker.lagSmoothing(0) // Disable GSAP's lag smoothing for Lenis
  })

  onUnmounted(() => {
    lenis.value?.destroy()
    lenis.value = null
  })

  return { lenis }
}
```

### Step 2 — ScrollTrigger Progress Refs

Each DOM section has a corresponding `ScrollTrigger` instance that outputs a `progress` value (`0 → 1`). This progress is written into **reactive refs** that the 3D layer reads.

```ts
// composables/useScrollProgress.ts
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export interface SceneProgress {
  hero: Ref<number>
  journey: Ref<number>
  masterpiece: Ref<number>
  arsenal: Ref<number>
}

export function useScrollProgress(): SceneProgress {
  const hero = ref(0)
  const journey = ref(0)
  const masterpiece = ref(0)
  const arsenal = ref(0)

  onMounted(() => {
    // One ScrollTrigger per DOM section
    createSectionTrigger('#hero-section', hero)
    createSectionTrigger('#journey-section', journey)
    createSectionTrigger('#masterpiece-section', masterpiece)
    createSectionTrigger('#arsenal-section', arsenal)
  })

  return { hero, journey, masterpiece, arsenal }
}

function createSectionTrigger(selector: string, progressRef: Ref<number>) {
  ScrollTrigger.create({
    trigger: selector,
    start: 'top bottom',     // Section enters viewport
    end: 'bottom top',       // Section leaves viewport
    scrub: true,             // 🔑 Ties animation to scroll position, not time
    onUpdate: (self) => {
      progressRef.value = self.progress // 0 → 1
    },
  })
}
```

### Step 3 — 3D Consumes Progress via `useRenderLoop`

The 3D scene components read the reactive progress refs inside TresJS's `useRenderLoop`, which runs on every `requestAnimationFrame`. This ensures all 3D updates are synchronized with the GPU frame.

```vue
<!-- components/3d/HeroScene.vue -->
<script setup lang="ts">
import { useRenderLoop } from '@tresjs/core'
import { Vector3, MathUtils } from 'three'

const { hero: progress } = useScrollProgress()

const meshRef = ref(null)
const targetRotation = new Vector3()

const { onLoop } = useRenderLoop()

onLoop(({ elapsed }) => {
  if (!meshRef.value) return

  const p = progress.value

  // Interpolate rotation based on scroll progress
  targetRotation.set(
    p * Math.PI * 0.5,   // Rotate 90° over the section
    p * Math.PI * 2,     // Full rotation
    0
  )

  // Smooth damp toward target (avoids jittery snapping)
  meshRef.value.rotation.x = MathUtils.lerp(
    meshRef.value.rotation.x,
    targetRotation.x,
    0.08
  )
  meshRef.value.rotation.y = MathUtils.lerp(
    meshRef.value.rotation.y,
    targetRotation.y,
    0.08
  )
})
</script>

<template>
  <TresMesh ref="meshRef">
    <TresIcosahedronGeometry :args="[1, 4]" />
    <TresMeshStandardMaterial
      color="#00DC82"
      :wireframe="true"
    />
  </TresMesh>
</template>
```

### The Golden Rule

> **Never animate 3D objects directly inside ScrollTrigger callbacks.** ScrollTrigger fires on the main thread at scroll frequency (potentially 120+ times/sec on high refresh displays). Instead, write to a reactive ref, and let `useRenderLoop` (which runs on rAF at native display refresh) consume it. This decouples scroll events from render frames.

---

## 3. State Management — The Director

The **Director** is the centralized brain that knows which Act the user is viewing, which 3D scenes should be active, and what the camera should be doing.

### Recommendation: Pinia Store

For a project of this complexity, a **Pinia store** is the right choice over `useState`. Reasons:

| Feature | `useState` | **Pinia** ✅ |
|---------|-----------|------|
| DevTools inspection | ❌ | ✅ Full Vue DevTools integration |
| Getters (computed) | Manual | ✅ Built-in |
| Actions (methods) | Manual | ✅ Built-in |
| Plugin ecosystem | ❌ | ✅ (Persistence, logging) |
| Type safety | Basic | ✅ Full TS inference |
| Multi-store composition | Awkward | ✅ Native |

### The Director Store

```ts
// stores/director.ts
import { defineStore } from 'pinia'
import { Vector3 } from 'three'

export type ActName = 'hero' | 'journey' | 'masterpiece' | 'arsenal' | 'contact'

interface CameraState {
  position: [number, number, number]
  target: [number, number, number]
}

const CAMERA_PRESETS: Record<ActName, CameraState> = {
  hero:         { position: [0, 0, 5],   target: [0, 0, 0] },
  journey:      { position: [3, 2, 8],   target: [0, 1, 0] },
  masterpiece:  { position: [-2, 1, 6],  target: [0, 0.5, 0] },
  arsenal:      { position: [0, 3, 7],   target: [0, 0, -2] },
  contact:      { position: [0, 0, 10],  target: [0, 0, 0] },
}

export const useDirectorStore = defineStore('director', () => {
  // ── State ──
  const currentAct = ref<ActName>('hero')
  const scrollProgress = reactive<Record<ActName, number>>({
    hero: 0,
    journey: 0,
    masterpiece: 0,
    arsenal: 0,
    contact: 0,
  })

  // ── Getters ──
  const activeScenes = computed(() => {
    const scenes = new Set<ActName>()
    // Keep current + adjacent acts loaded for smooth transitions
    const acts: ActName[] = ['hero', 'journey', 'masterpiece', 'arsenal', 'contact']
    const idx = acts.indexOf(currentAct.value)
    if (idx > 0) scenes.add(acts[idx - 1])
    scenes.add(acts[idx])
    if (idx < acts.length - 1) scenes.add(acts[idx + 1])
    return scenes
  })

  const cameraState = computed(() => CAMERA_PRESETS[currentAct.value])

  // ── Actions ──
  function setAct(act: ActName) {
    if (currentAct.value === act) return
    currentAct.value = act
  }

  function updateProgress(act: ActName, progress: number) {
    scrollProgress[act] = progress

    // Auto-detect current act based on highest visible progress
    if (progress > 0.3 && progress < 0.8) {
      setAct(act)
    }
  }

  return {
    currentAct,
    scrollProgress,
    activeScenes,
    cameraState,
    setAct,
    updateProgress,
  }
})
```

### Scene Activation Strategy

The `activeScenes` computed property uses a **proximity window**: it keeps the current scene, plus `n-1` and `n+1`, mounted. This ensures:

1. **The current scene** is always rendered.
2. **The next scene** is pre-initialized (no pop-in during scroll).
3. **The previous scene** remains available for scroll-back.
4. **Distant scenes** are unmounted (freeing GPU memory).

```mermaid
stateDiagram-v2
    direction LR

    state "ACT I: Hero" as Hero
    state "ACT II: Journey" as Journey
    state "ACT III: Masterpiece" as Masterpiece
    state "ACT IV: Arsenal" as Arsenal
    state "Epilogue: Contact" as Contact

    [*] --> Hero : Page Load
    Hero --> Journey : scroll progress > 0.3
    Journey --> Masterpiece : scroll progress > 0.3
    Masterpiece --> Arsenal : scroll progress > 0.3
    Arsenal --> Contact : scroll progress > 0.3

    Contact --> Arsenal : scroll back
    Arsenal --> Masterpiece : scroll back
    Masterpiece --> Journey : scroll back
    Journey --> Hero : scroll back
```

---

## 4. Component Structure — DOM/3D Pairing

Every narrative section has **two components**: a DOM layer (content, typography, UI) and a 3D layer (WebGL objects, camera behavior).

### Component Tree

```
app.vue
│
├── [WEBGL LAYER] <TresCanvas>
│   ├── <GlobalLighting />           # Shared ambient + directional lights
│   ├── <GlobalParticles />          # Background star field / particles
│   │
│   ├── <HeroScene />                # ACT I  — Abstract geometry
│   ├── <JourneyScene />             # ACT II — Timeline 3D nodes
│   ├── <MasterpieceScene />         # ACT III — Product architecture viz
│   └── <ArsenalScene />             # ACT IV — Code/terminal 3D elements
│
├── [DOM LAYER] <NuxtPage />
│   └── pages/index.vue
│       ├── <HeroSection />          # ACT I  — Title, tagline, CTA
│       ├── <JourneySection />       # ACT II — Timeline cards, roles
│       ├── <MasterpieceSection />   # ACT III — MV Hub feature copy
│       ├── <ArsenalSection />       # ACT IV — Sa5er CLI showcase
│       └── <ContactSection />       # Epilogue — Form, socials
│
└── [SHARED]
    ├── composables/
    │   ├── useSmoothScroll.ts       # Lenis initialization
    │   ├── useScrollProgress.ts     # ScrollTrigger → reactive refs
    │   ├── useDirector.ts           # Facade over the Director store
    │   ├── useThreeHelpers.ts       # Dispose, pool, resize utilities
    │   └── useDeviceCapability.ts   # GPU tier detection
    │
    └── stores/
        └── director.ts              # Pinia Director store
```

### Naming Convention

| DOM Component | 3D Component | Shared Composable |
|---------------|-------------|-------------------|
| `HeroSection.vue` | `HeroScene.vue` | `useHeroAnimation.ts` |
| `JourneySection.vue` | `JourneyScene.vue` | `useJourneyAnimation.ts` |
| `MasterpieceSection.vue` | `MasterpieceScene.vue` | `useMasterpieceAnimation.ts` |
| `ArsenalSection.vue` | `ArsenalScene.vue` | `useArsenalAnimation.ts` |

Each `use[Act]Animation.ts` composable houses the act-specific animation logic (keyframes, easing curves, 3D math), consumed by both the DOM and 3D layers if needed.

---

## 5. Performance & Optimization Limits

### 5.1 — Frame Budget

At **60 FPS**, each frame has **~16.6ms**. At **120 FPS** (ProMotion), it's **~8.3ms**. Every operation inside `useRenderLoop` must respect this budget.

| Budget Allocation | Max Time |
|-------------------|----------|
| Lenis + ScrollTrigger | ≤ 1ms |
| Director state reads | ≤ 0.5ms |
| 3D lerp/math | ≤ 2ms |
| Three.js render call | ≤ 10ms |
| **Headroom** | **≥ 3ms** |

### 5.2 — Geometry & Material Disposal

Three.js does **not** garbage-collect GPU resources. You must manually dispose.

```ts
// composables/useThreeHelpers.ts
import type { Object3D, Mesh, Material, BufferGeometry } from 'three'

export function disposeObject(obj: Object3D) {
  obj.traverse((child) => {
    if ((child as Mesh).isMesh) {
      const mesh = child as Mesh

      // Dispose geometry
      if (mesh.geometry) {
        (mesh.geometry as BufferGeometry).dispose()
      }

      // Dispose material(s)
      if (mesh.material) {
        const materials = Array.isArray(mesh.material)
          ? mesh.material
          : [mesh.material]

        materials.forEach((mat: Material) => {
          // Dispose all texture maps
          Object.values(mat).forEach((value) => {
            if (value?.isTexture) value.dispose()
          })
          mat.dispose()
        })
      }
    }
  })
}
```

**Rule:** Every 3D scene component must call `disposeObject` in its `onUnmounted` hook. No exceptions.

### 5.3 — Object Pooling vs. Mount/Unmount

| Strategy | Use When |
|----------|----------|
| **Mount/Unmount** (`v-if`) | Complex scenes with many unique objects (e.g., entire Act scenes). The Director handles this via `activeScenes`. |
| **Object Pooling** | Repeated, identical objects (particles, timeline dots, floating cubes). Pre-allocate a pool and toggle `visible` property. |

```ts
// Object pooling example
const POOL_SIZE = 50

// Create pool once
const pool = Array.from({ length: POOL_SIZE }, () => {
  const mesh = new Mesh(sharedGeometry, sharedMaterial)
  mesh.visible = false
  scene.add(mesh)
  return mesh
})

// Activate/deactivate from pool
function activateFromPool(index: number, position: Vector3) {
  const mesh = pool[index]
  mesh.position.copy(position)
  mesh.visible = true
}
```

> **Never** create `new Mesh()` or `new Material()` inside `useRenderLoop`. All allocations happen at mount time.

### 5.4 — Pixel Ratio Limiting

High-DPI displays (Retina = 2x, some phones = 3x) multiply the number of rendered pixels. Cap it.

```ts
// In TresCanvas config
const canvasConfig = computed(() => ({
  clearColor: '#000000',
  antialias: true,
  powerPreference: 'high-performance',
  // 🔑 Cap pixel ratio to 2, regardless of device
  dpr: Math.min(window.devicePixelRatio, 2),
}))
```

### 5.5 — Resize Handling

Resize events fire rapidly. Debounce them and batch Three.js updates.

```ts
// composables/useThreeHelpers.ts
export function useResizeHandler(renderer: WebGLRenderer, camera: PerspectiveCamera) {
  let resizeTimeout: ReturnType<typeof setTimeout>

  const onResize = () => {
    clearTimeout(resizeTimeout)
    resizeTimeout = setTimeout(() => {
      const width = window.innerWidth
      const height = window.innerHeight

      camera.aspect = width / height
      camera.updateProjectionMatrix()

      renderer.setSize(width, height)
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    }, 150) // 150ms debounce
  }

  window.addEventListener('resize', onResize)

  onUnmounted(() => {
    window.removeEventListener('resize', onResize)
    clearTimeout(resizeTimeout)
  })
}
```

### 5.6 — Strict Performance Rules

| # | Rule | Severity |
|---|------|----------|
| 1 | **No `new` allocations inside render loops** | 🔴 Critical |
| 2 | **Dispose all GPU resources on unmount** | 🔴 Critical |
| 3 | **Cap `dpr` to 2** | 🟡 High |
| 4 | **Debounce resize events (≥100ms)** | 🟡 High |
| 5 | **Use `lerp` / `damp`, never snap** | 🟢 Medium |
| 6 | **Limit draw calls to < 100 per frame** | 🟡 High |
| 7 | **Compress all `.glb` models (Draco/Meshopt)** | 🟡 High |
| 8 | **Texture max resolution: 2048×2048** | 🟢 Medium |
| 9 | **Use `InstancedMesh` for repeated geometry** | 🟢 Medium |
| 10 | **Profile with `stats.js` / Chrome Performance tab biweekly** | 🟢 Medium |

---

## 6. Mobile Strategy

Mobile devices have limited GPU power and thermal budgets. The experience must **degrade gracefully**, not simply break.

### GPU Tier Detection

Use [`detect-gpu`](https://github.com/pmndrs/detect-gpu) to classify the device at startup.

```ts
// composables/useDeviceCapability.ts
import { getGPUTier } from 'detect-gpu'

export type QualityTier = 'high' | 'medium' | 'low'

export async function useDeviceCapability() {
  const tier = ref<QualityTier>('high')

  const gpuTier = await getGPUTier()

  if (gpuTier.tier <= 1 || gpuTier.isMobile) {
    tier.value = 'low'
  } else if (gpuTier.tier === 2) {
    tier.value = 'medium'
  } else {
    tier.value = 'high'
  }

  return { tier }
}
```

### Tier-Based Rendering

| Feature | 🟢 High | 🟡 Medium | 🔴 Low (Mobile) |
|---------|---------|-----------|------------------|
| Particle count | 5,000 | 1,500 | 300 |
| Post-processing | Bloom + FXAA | FXAA only | None |
| Shadow maps | 2048px | 1024px | Disabled |
| Model LOD | Full | Simplified | Baked textures |
| Pixel ratio cap | 2 | 1.5 | 1 |
| Background animation | Full 3D | Reduced 3D | CSS gradient fallback |

### Mobile Fallback Pattern

```vue
<template>
  <!-- Full 3D for capable devices -->
  <TresMesh v-if="tier !== 'low'">
    <TresIcosahedronGeometry :args="[1, detail]" />
    <TresMeshStandardMaterial :wireframe="true" />
  </TresMesh>

  <!-- CSS-only fallback for low-tier -->
  <div v-else class="hero-fallback">
    <!-- Animated CSS gradient / SVG -->
  </div>
</template>

<script setup lang="ts">
const { tier } = await useDeviceCapability()
const detail = computed(() => tier.value === 'high' ? 4 : 2)
</script>
```

---

## Quick Reference — The Full Pipeline

```mermaid
graph TD
    subgraph "Input Layer"
        A["🖱️ User Scroll Event"]
    end

    subgraph "Scroll Processing"
        B["Lenis — Smooth interpolation"]
        C["GSAP ScrollTrigger — Progress 0→1"]
    end

    subgraph "State Layer"
        D["Pinia Director Store"]
        D1["currentAct"]
        D2["scrollProgress"]
        D3["activeScenes"]
        D4["cameraState"]
    end

    subgraph "Render Layer"
        E["TresJS useRenderLoop (rAF)"]
        F["Camera lerp"]
        G["Object transforms"]
        H["Material uniforms"]
    end

    subgraph "Output"
        I["🎬 60+ FPS Frame"]
    end

    A --> B --> C --> D
    D --> D1 & D2 & D3 & D4
    D2 --> E
    D4 --> F
    E --> F & G & H --> I
```

---

> **This document is the source of truth for architectural decisions.** All engineers working on this project should read and follow it before writing any 3D or scroll-related code. Any deviations must be discussed and documented here first.
