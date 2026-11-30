'use client';

import { useRef } from 'react';
import { CON_MOVIMIENTO, gsap, useGSAP } from './gsap';

/**
 * Cursor dorado (solo con mouse) + botones magnéticos ([data-magnetic]).
 * El aro crece sobre enlaces y muestra un texto sobre [data-cursor="Ver"].
 */
export function Cursor() {
  const aro = useRef<HTMLDivElement>(null);
  const punto = useRef<HTMLDivElement>(null);
  const etiqueta = useRef<HTMLSpanElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(`(pointer: fine) and ${CON_MOVIMIENTO}`, () => {
      const a = aro.current!;
      const p = punto.current!;
      gsap.set([a, p], { autoAlpha: 1, xPercent: -50, yPercent: -50 });
      const ax = gsap.quickTo(a, 'x', { duration: 0.45, ease: 'power3' });
      const ay = gsap.quickTo(a, 'y', { duration: 0.45, ease: 'power3' });
      const px = gsap.quickTo(p, 'x', { duration: 0.1 });
      const py = gsap.quickTo(p, 'y', { duration: 0.1 });

      const mover = (e: PointerEvent) => {
        ax(e.clientX);
        ay(e.clientY);
        px(e.clientX);
        py(e.clientY);
        const sobre = (e.target as Element | null)?.closest?.('a, button, [data-cursor]') as HTMLElement | null;
        const texto = sobre?.dataset.cursor ?? '';
        etiqueta.current!.textContent = texto;
        gsap.to(a, { scale: texto ? 2.6 : sobre ? 1.8 : 1, backgroundColor: texto ? 'rgba(200,55,45,.9)' : 'rgba(201,162,39,0)', duration: 0.3 });
      };
      window.addEventListener('pointermove', mover);

      // Botones magnéticos
      const limpiezas = gsap.utils.toArray<HTMLElement>('[data-magnetic]').map((el) => {
        const xTo = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3' });
        const yTo = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3' });
        const enMov = (e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          xTo((e.clientX - (r.left + r.width / 2)) * 0.35);
          yTo((e.clientY - (r.top + r.height / 2)) * 0.35);
        };
        const fuera = () => gsap.to(el, { x: 0, y: 0, duration: 0.9, ease: 'elastic.out(1, .35)' });
        el.addEventListener('pointermove', enMov);
        el.addEventListener('pointerleave', fuera);
        return () => {
          el.removeEventListener('pointermove', enMov);
          el.removeEventListener('pointerleave', fuera);
        };
      });

      return () => {
        window.removeEventListener('pointermove', mover);
        limpiezas.forEach((f) => f());
      };
    });
    return () => mm.revert();
  });

  return (
    <>
      <div
        ref={aro}
        aria-hidden="true"
        className="invisible pointer-events-none fixed left-0 top-0 z-[90] w-9 h-9 rounded-full border border-gold-light flex items-center justify-center"
      >
        <span ref={etiqueta} className="font-label text-[5px] uppercase tracking-widest text-washi" />
      </div>
      <div ref={punto} aria-hidden="true" className="invisible pointer-events-none fixed left-0 top-0 z-[91] w-1.5 h-1.5 rounded-full bg-primary" />
    </>
  );
}
