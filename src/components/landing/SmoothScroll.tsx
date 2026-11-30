'use client';

import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { useEffect } from 'react';
import { gsap, ScrollTrigger, SIN_MOVIMIENTO } from './gsap';

declare global {
  interface Window {
    /** Instancia de Lenis (para que otros componentes puedan mover el scroll sin pelear con él). */
    kintsugiLenis?: Lenis;
  }
}

/** Scroll suave (Lenis) sincronizado con ScrollTrigger. En celular se deja el scroll nativo. */
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia(SIN_MOVIMIENTO).matches) return;
    const lenis = new Lenis({ lerp: 0.09, anchors: { offset: -64 } });
    lenis.on('scroll', ScrollTrigger.update);
    window.kintsugiLenis = lenis;
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      if (window.kintsugiLenis === lenis) window.kintsugiLenis = undefined;
    };
  }, []);
  return null;
}
