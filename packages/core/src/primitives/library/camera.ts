import type { AnimationFn } from '../types';

/** Camera shake: random tremor */
export const cameraShake: AnimationFn = (p) => ({
  cameraX: (Math.sin(p * 73.7) + Math.sin(p * 131.3)) * 5,
  cameraY: (Math.cos(p * 97.1) + Math.cos(p * 157.7)) * 5,
});

/** Camera zoom: push in/out */
export const cameraZoom: AnimationFn = (p) => ({ cameraZoom: 1 + p * 0.1 });

/** Factory: create cameraZoom with custom amount */
export function cameraZoomBy(amount = 0.1): AnimationFn {
  return (p) => ({ cameraZoom: 1 + p * amount });
}

/** Camera pan: horizontal movement */
export const cameraPan: AnimationFn = (p) => ({
  cameraX: p * 50,
});

/** Factory: create cameraPan with custom distance */
export function cameraPanBy(distance = 50): AnimationFn {
  return (p) => ({ cameraX: p * distance });
}

/** Camera dolly: forward/backward zoom with perspective */
export const cameraDolly: AnimationFn = (p) => ({
  cameraZoom: 1 + p * 0.2,
  cameraY: p * -10,
});

/** Camera rack: focus shift via zoom */
export const cameraRack: AnimationFn = (p) => ({
  cameraZoom: 1 + Math.sin(p * Math.PI) * 0.05,
});

/** Camera vertigo: dolly zoom (Hitchcock effect) */
export const cameraVertigo: AnimationFn = (p) => ({
  cameraZoom: 1 + p * 0.3,
  cameraY: p * 20,
});

/** Camera tilt: vertical rotation feel */
export const cameraTilt: AnimationFn = (p) => ({
  cameraRotate: p * 5,
  cameraY: p * -15,
});

/** Camera roll: rotational movement */
export const cameraRoll: AnimationFn = (p) => ({
  cameraRotate: p * 10,
});
