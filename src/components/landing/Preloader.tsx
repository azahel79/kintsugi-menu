'use client';

import { useRef, useState } from 'react';
import { gsap, marcarListo, SIN_MOVIMIENTO, useGSAP } from './gsap';

const CLAVE = 'kintsugi-telon-visto';

/**
 * Telón de entrada: cae el sello 金継ぎ y se abre una cortina noren roja.
 * Solo la primera vez por sesión; después se desvanece rápido.
 * Si JavaScript no carga, se oculta sola a los 4 s (animación CSS de respaldo).
 */
export function Preloader() {
  const ref = useRef<HTMLDivElement>(null);
  const [fuera, setFuera] = useState(false);

  useGSAP(
    () => {
      let visto = false;
      try {
        visto = sessionStorage.getItem(CLAVE) === '1';
      } catch {}
      if (visto || window.matchMedia(SIN_MOVIMIENTO).matches) {
        marcarListo();
        gsap.to(ref.current, { autoAlpha: 0, duration: 0.35, onComplete: () => setFuera(true) });
        return;
      }
      const tl = gsap.timeline({
        onComplete: () => {
          try {
            sessionStorage.setItem(CLAVE, '1');
          } catch {}
          setFuera(true);
        },
      });
      // Corto a propósito (~1.4 s): en celular un telón largo se siente como página lenta.
      tl.from('.pl-sello', { scale: 2.4, rotate: -25, autoAlpha: 0, duration: 0.4, ease: 'back.out(2.2)' })
        .from('.pl-linea', { scaleX: 0, duration: 0.35, ease: 'power3.out' }, '-=0.15')
        .from('.pl-texto', { autoAlpha: 0, y: 12, duration: 0.3 }, '<')
        .to('.pl-centro', { autoAlpha: 0, scale: 0.85, duration: 0.25, ease: 'power2.in' }, '+=0.15')
        .to('.pl-izq', { xPercent: -105, skewY: -3, duration: 0.6, ease: 'power3.inOut' }, '<0.05')
        .to('.pl-der', { xPercent: 105, skewY: 3, duration: 0.6, ease: 'power3.inOut' }, '<')
        .add(marcarListo, '<0.1');
    },
    { scope: ref },
  );

  if (fuera) return null;

  return (
    <div ref={ref} aria-hidden="true" className="fixed inset-0 z-[100] flex overflow-hidden animate-[ocultar_0s_3s_forwards]">
      <div className="pl-izq relative h-full w-1/2 bg-noren border-r border-black/30" />
      <div className="pl-der relative h-full w-1/2 bg-noren border-l border-black/30" />
      <div className="pl-centro absolute inset-0 flex flex-col items-center justify-center gap-5">
        <span className="pl-sello w-28 h-28 rounded-md bg-ink-black border-2 border-kintsugi-gold flex items-center justify-center font-brush text-[34px] text-gold-light rotate-[-6deg] shadow-[0_10px_40px_rgba(0,0,0,.5)]">
          金継ぎ
        </span>
        <span className="pl-linea h-px w-40 bg-linear-to-r from-transparent via-gold-light to-transparent" />
        <span className="pl-texto font-label text-label-sm tracking-[.4em] uppercase text-washi">Cocina japonesa</span>
      </div>
    </div>
  );
}
