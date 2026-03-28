import { useRenderLoop } from '@tresjs/core'
import { MathUtils, Vector3 } from 'three'
import { useDirectorStore } from '~/stores/director'

/**
 * Smoothly lerps the camera toward the Director's target position
 * instead of snapping instantly on act change.
 */
export function useCameraLerp() {
  const director = useDirectorStore()
  const cameraRef = ref()

  const currentPos = new Vector3(0, 0, 5)
  const currentTarget = new Vector3(0, 0, 0)

  const { onLoop } = useRenderLoop()

  onLoop(() => {
    if (!cameraRef.value) return

    const state = director.cameraState
    const lerpSpeed = 0.03

    // Smoothly interpolate position
    currentPos.x = MathUtils.lerp(currentPos.x, state.position[0], lerpSpeed)
    currentPos.y = MathUtils.lerp(currentPos.y, state.position[1], lerpSpeed)
    currentPos.z = MathUtils.lerp(currentPos.z, state.position[2], lerpSpeed)

    cameraRef.value.position.set(currentPos.x, currentPos.y, currentPos.z)

    // Smoothly interpolate lookAt target
    currentTarget.x = MathUtils.lerp(currentTarget.x, state.target[0], lerpSpeed)
    currentTarget.y = MathUtils.lerp(currentTarget.y, state.target[1], lerpSpeed)
    currentTarget.z = MathUtils.lerp(currentTarget.z, state.target[2], lerpSpeed)

    cameraRef.value.lookAt(currentTarget.x, currentTarget.y, currentTarget.z)
  })

  return { cameraRef }
}
