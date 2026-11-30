'use client';

import { useRef } from 'react';
import { CINTAS } from './cintas';
import { CON_MOVIMIENTO, gsap, ScrollTrigger, useGSAP } from './gsap';


const FILA_1 = CINTAS.inicio.arriba;
const FILA_2 = CINTAS.inicio.abajo;

function Fila({ palabras, clase }: { palabras: readonly string[]; clase: string }) {
  const contenido = palabras.map((p, i) => (
    <span key={i} className="flex items-center gap-6 shrink-0" lang={/[a-z]/i.test(p) ? undefined : 'ja'}>
      <span className={/[a-z]/i.test(p) ? 'font-display' : 'font-jp font-bold'}>{p}</span>
      <span className="text-kintsugi-gold" aria-hidden="true">✦</span>
    </span>
  ));
  return (
    // Dos copias idénticas: al recorrer el 50% el inicio vuelve a coincidir (bucle sin salto).
    <div className={`fila flex w-max whitespace-nowrap ${clase}`}>
      <span className="flex gap-6 pr-6 shrink-0">{contenido}</span>
      <span className="flex gap-6 pr-6 shrink-0">{contenido}</span>
    </div>
  );
}

/**
 * Dos cintas de texto que corren en sentidos opuestos y se aceleran con la velocidad del scroll.
 * Va a la entrada de cada sección; `invertida` cambia la inclinación y los colores
 * (cinta negra arriba) para las secciones con fondo rojo o para alternar.
 */
export function Marquee({
  arriba = FILA_1,
  abajo = FILA_2,
  invertida = false,
}: {
  arriba?: readonly string[];
  abajo?: readonly string[];
  invertida?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(CON_MOVIMIENTO, () => {
        const filas = gsap.utils.toArray<HTMLElement>('.fila', ref.current);
        const tls = filas.map((f, i) =>
          gsap.fromTo(f, { xPercent: i ? -50 : 0 }, { xPercent: i ? 0 : -50, duration: 38, ease: 'none', repeat: -1 }),
        );
        let freno: gsap.core.Tween | null = null;
        // Solo corren mientras la cinta está en pantalla (son 5: fuera de vista no gastan nada).
        tls.forEach((t) => t.pause());
        ScrollTrigger.create({
          trigger: ref.current,
          start: 'top bottom',
          end: 'bottom top',
          onToggle: (self) => tls.forEach((t) => (self.isActive ? t.play() : t.pause())),
          onUpdate: (self) => {
            const v = Math.min(Math.abs(self.getVelocity()) / 220, 6);
            tls.forEach((t) => t.timeScale(1 + v));
            freno?.kill();
            freno = gsap.to(tls, { timeScale: 1, duration: 1.2, ease: 'power2.out', delay: 0.1 });
          },
        });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  const roja = 'bg-primary text-washi border-y-2 border-kintsugi-gold';
  const negra = 'bg-ink-black text-washi border-y border-kintsugi-gold/60';
  return (
    <div ref={ref} aria-hidden="true" className="relative z-10 -my-6 overflow-hidden py-6">
      <div className={`${invertida ? `rotate-2 ${negra}` : `-rotate-2 ${roja}`} py-3 text-[clamp(1.4rem,4vw,2.6rem)] shadow-[0_10px_30px_rgba(0,0,0,.35)]`}>
        <Fila palabras={arriba} clase="" />
      </div>
      <div className={`${invertida ? `-rotate-1 ${roja}` : `rotate-1 ${negra}`} -mt-2 py-2 text-[clamp(1rem,2.6vw,1.6rem)]`}>
        <Fila palabras={abajo} clase="" />
      </div>
    </div>
  );
}
