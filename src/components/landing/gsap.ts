/* GSAP con sus plugins registrados una sola vez (ScrollTrigger, SplitText, DrawSVG, ScrambleText, CustomEase). */
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { CustomEase } from 'gsap/CustomEase';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin, ScrambleTextPlugin, CustomEase, useGSAP);

// Trazo de pincel: arranca con fuerza y se asienta despacio.
CustomEase.create('pincel', 'M0,0 C0.12,0.62 0.28,0.96 0.5,0.99 0.72,1.01 0.86,1 1,1');

export { gsap, ScrollTrigger, SplitText, useGSAP };

type VentanaKintsugi = Window & { __kintsugiListo?: boolean };

/** El telón de entrada avisa que ya se abrió: la portada empieza su animación. */
export function marcarListo() {
  (window as VentanaKintsugi).__kintsugiListo = true;
  window.dispatchEvent(new Event('kintsugi:listo'));
}

export function alListo(cb: () => void) {
  if ((window as VentanaKintsugi).__kintsugiListo) {
    cb();
    return () => {};
  }
  window.addEventListener('kintsugi:listo', cb, { once: true });
  return () => window.removeEventListener('kintsugi:listo', cb);
}

export const SIN_MOVIMIENTO = '(prefers-reduced-motion: reduce)';
export const CON_MOVIMIENTO = '(prefers-reduced-motion: no-preference)';
/** Pantallas grandes con animaciones: aquí van los efectos caros (sección fija, filtros). */
export const ESCRITORIO = '(min-width: 768px) and (prefers-reduced-motion: no-preference)';
/** Celular: animaciones ligeras (solo transform y opacidad). */
export const MOVIL = '(max-width: 767px)';
