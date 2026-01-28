import type { AnimationFn, LibraryEntry } from '../types';

// ─── Import all animation modules ───

import {
  fadeIn, fadeOut, flash, flicker, fadeInOut, blink, dimTo, pulseOpacity,
} from './opacity';

import {
  slideUp, slideDown, slideLeft, slideRight,
  slideUpBy, slideDownBy, slideLeftBy, slideRightBy,
  drift, bounce, shake, orbit, jitter,
} from './position';

import {
  growIn, shrinkOut, pop, breathe, pulse, squeeze, stretch, elasticIn,
} from './scale';

import {
  spinIn, spinOut, tilt, wobble, rock, flip, spiralIn, pendulum,
} from './rotation';

import {
  focusIn, focusOut, defocus, rackFocus, softPulse, motionBlur,
} from './blur';

import {
  irisOpen, irisClose, wipeLeft, wipeRight, wipeUp, wipeDown,
  reveal, curtain, diamond, hexagon, blinds,
} from './clip';

import {
  glowIn, glowOut, pulsateGlow, neonFlicker, shimmer, breatheGlow,
} from './glow';

import {
  drawIn, eraseOut, dashMarch, strokePulse, strokeGrow, strokeShrink,
} from './stroke';

import {
  colorShift, flashColor, desaturate, warmShift, coolShift, invertShift,
} from './color';

import {
  cameraShake, cameraZoom, cameraZoomBy, cameraPan, cameraPanBy,
  cameraDolly, cameraRack, cameraVertigo, cameraTilt, cameraRoll,
} from './camera';

import {
  popIn, popOut, bounceIn, materialise, slideAndFade,
  dissolve, dropIn, zoomBlur, glitchIn, typewriterReveal,
} from './composite';

// ─── Registry ───

const registry = new Map<string, LibraryEntry>();

function register(name: string, fn: AnimationFn, category: string): void {
  registry.set(name, { fn, category });
}

// Opacity
register('fadeIn', fadeIn, 'opacity');
register('fadeOut', fadeOut, 'opacity');
register('flash', flash, 'opacity');
register('flicker', flicker, 'opacity');
register('fadeInOut', fadeInOut, 'opacity');
register('blink', blink, 'opacity');
register('dimTo', dimTo, 'opacity');
register('pulseOpacity', pulseOpacity, 'opacity');

// Position
register('slideUp', slideUp, 'position');
register('slideDown', slideDown, 'position');
register('slideLeft', slideLeft, 'position');
register('slideRight', slideRight, 'position');
register('drift', drift, 'position');
register('bounce', bounce, 'position');
register('shake', shake, 'position');
register('orbit', orbit, 'position');
register('jitter', jitter, 'position');

// Scale
register('growIn', growIn, 'scale');
register('shrinkOut', shrinkOut, 'scale');
register('pop', pop, 'scale');
register('breathe', breathe, 'scale');
register('pulse', pulse, 'scale');
register('squeeze', squeeze, 'scale');
register('stretch', stretch, 'scale');
register('elasticIn', elasticIn, 'scale');

// Rotation
register('spinIn', spinIn, 'rotation');
register('spinOut', spinOut, 'rotation');
register('tilt', tilt, 'rotation');
register('wobble', wobble, 'rotation');
register('rock', rock, 'rotation');
register('flip', flip, 'rotation');
register('spiralIn', spiralIn, 'rotation');
register('pendulum', pendulum, 'rotation');

// Blur
register('focusIn', focusIn, 'blur');
register('focusOut', focusOut, 'blur');
register('defocus', defocus, 'blur');
register('rackFocus', rackFocus, 'blur');
register('softPulse', softPulse, 'blur');
register('motionBlur', motionBlur, 'blur');

// Clip
register('irisOpen', irisOpen, 'clip');
register('irisClose', irisClose, 'clip');
register('wipeLeft', wipeLeft, 'clip');
register('wipeRight', wipeRight, 'clip');
register('wipeUp', wipeUp, 'clip');
register('wipeDown', wipeDown, 'clip');
register('reveal', reveal, 'clip');
register('curtain', curtain, 'clip');
register('diamond', diamond, 'clip');
register('hexagon', hexagon, 'clip');
register('blinds', blinds, 'clip');

// Glow
register('glowIn', glowIn, 'glow');
register('glowOut', glowOut, 'glow');
register('pulsateGlow', pulsateGlow, 'glow');
register('neonFlicker', neonFlicker, 'glow');
register('shimmer', shimmer, 'glow');
register('breatheGlow', breatheGlow, 'glow');

// Stroke
register('drawIn', drawIn, 'stroke');
register('eraseOut', eraseOut, 'stroke');
register('dashMarch', dashMarch, 'stroke');
register('strokePulse', strokePulse, 'stroke');
register('strokeGrow', strokeGrow, 'stroke');
register('strokeShrink', strokeShrink, 'stroke');

// Color
register('colorShift', colorShift, 'color');
register('flashColor', flashColor, 'color');
register('desaturate', desaturate, 'color');
register('warmShift', warmShift, 'color');
register('coolShift', coolShift, 'color');
register('invertShift', invertShift, 'color');

// Camera
register('cameraShake', cameraShake, 'camera');
register('cameraZoom', cameraZoom, 'camera');
register('cameraPan', cameraPan, 'camera');
register('cameraDolly', cameraDolly, 'camera');
register('cameraRack', cameraRack, 'camera');
register('cameraVertigo', cameraVertigo, 'camera');
register('cameraTilt', cameraTilt, 'camera');
register('cameraRoll', cameraRoll, 'camera');

// Composite
register('popIn', popIn, 'composite');
register('popOut', popOut, 'composite');
register('bounceIn', bounceIn, 'composite');
register('materialise', materialise, 'composite');
register('slideAndFade', slideAndFade, 'composite');
register('dissolve', dissolve, 'composite');
register('dropIn', dropIn, 'composite');
register('zoomBlur', zoomBlur, 'composite');
register('glitchIn', glitchIn, 'composite');
register('typewriterReveal', typewriterReveal, 'composite');

// ─── Public API ───

/**
 * Look up an animation by name from the built-in library.
 * Returns undefined if not found.
 */
export function resolveAnimation(name: string): LibraryEntry | undefined {
  return registry.get(name);
}

/**
 * Register a custom animation in the library.
 */
export function registerAnimation(
  name: string,
  fn: AnimationFn,
  category = 'custom',
): void {
  registry.set(name, { fn, category });
}

/**
 * Get all registered animation names.
 */
export function getAnimationNames(): string[] {
  return Array.from(registry.keys());
}

/**
 * Get all animations in a category.
 */
export function getAnimationsByCategory(category: string): Array<{ name: string; fn: AnimationFn }> {
  const results: Array<{ name: string; fn: AnimationFn }> = [];
  for (const [name, entry] of registry) {
    if (entry.category === category) {
      results.push({ name, fn: entry.fn });
    }
  }
  return results;
}

// ─── Re-exports ───

// Opacity
export {
  fadeIn, fadeOut, flash, flicker, fadeInOut, blink, dimTo, pulseOpacity,
} from './opacity';

// Position
export {
  slideUp, slideDown, slideLeft, slideRight,
  slideUpBy, slideDownBy, slideLeftBy, slideRightBy,
  drift, bounce, shake, orbit, jitter,
} from './position';

// Scale
export {
  growIn, shrinkOut, pop, breathe, pulse, squeeze, stretch, elasticIn,
} from './scale';

// Rotation
export {
  spinIn, spinOut, tilt, wobble, rock, flip, spiralIn, pendulum,
} from './rotation';

// Blur
export {
  focusIn, focusOut, defocus, rackFocus, softPulse, motionBlur,
} from './blur';

// Clip
export {
  irisOpen, irisClose, wipeLeft, wipeRight, wipeUp, wipeDown,
  reveal, curtain, diamond, hexagon, blinds,
} from './clip';

// Glow
export {
  glowIn, glowOut, pulsateGlow, neonFlicker, shimmer, breatheGlow,
} from './glow';

// Stroke
export {
  drawIn, eraseOut, dashMarch, strokePulse, strokeGrow, strokeShrink,
} from './stroke';

// Color
export {
  colorShift, flashColor, desaturate, warmShift, coolShift, invertShift,
} from './color';

// Camera
export {
  cameraShake, cameraZoom, cameraZoomBy, cameraPan, cameraPanBy,
  cameraDolly, cameraRack, cameraVertigo, cameraTilt, cameraRoll,
} from './camera';

// Composite
export {
  popIn, popOut, bounceIn, materialise, slideAndFade,
  dissolve, dropIn, zoomBlur, glitchIn, typewriterReveal,
} from './composite';
