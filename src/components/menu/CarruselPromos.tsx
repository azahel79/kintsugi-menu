'use client';

import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';

const CADA = 6000; // ms entre promo y promo
const RETOMAR = 9000; // ms sin tocarlo antes de volver a avanzar solo

/**
 * Varias promos en la misma pestaña: en lugar de apilar carteles (empujan el menú hacia abajo),
 * van en un carrusel que se desliza con el dedo y avanza solo cada pocos segundos.
 * - Se asoma la orilla de la siguiente para que se note que hay más.
 * - Avanza solo mientras se ve; se pausa al tocarlo/pasar el mouse, y no avanza con "reducir movimiento".
 */
export function CarruselPromos({ slides }: { slides: ReactNode[] }) {
  const pista = useRef<HTMLDivElement>(null);
  const [actual, setActual] = useState(0);
  const actualRef = useRef(0);
  actualRef.current = actual;
  const pausaHasta = useRef(0);
  const n = slides.length;

  const ir = useCallback((i: number) => {
    const el = pista.current;
    const s = el?.children[i] as HTMLElement | undefined;
    if (!el || !s) return;
    const quieto = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollTo({ left: s.offsetLeft - (el.clientWidth - s.clientWidth) / 2, behavior: quieto ? 'auto' : 'smooth' });
  }, []);

  // Cuál promo está al centro (sirve igual si se desliza con el dedo o si avanza sola).
  const alDeslizar = () => {
    const el = pista.current;
    if (!el) return;
    const centro = el.scrollLeft + el.clientWidth / 2;
    let mejor = 0;
    let dist = Infinity;
    Array.from(el.children).forEach((c, i) => {
      const h = c as HTMLElement;
      const d = Math.abs(h.offsetLeft + h.clientWidth / 2 - centro);
      if (d < dist) {
        dist = d;
        mejor = i;
      }
    });
    setActual(mejor);
  };

  const pausar = () => {
    pausaHasta.current = Date.now() + RETOMAR;
  };

  // Avance automático: solo si se ve en pantalla, la pestaña está activa y nadie lo está tocando.
  useEffect(() => {
    const el = pista.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let visible = false;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { threshold: 0.5 });
    io.observe(el);
    const t = setInterval(() => {
      if (!visible || document.hidden || Date.now() < pausaHasta.current) return;
      ir((actualRef.current + 1) % n); // el índice lo actualiza alDeslizar al moverse
    }, CADA);
    return () => {
      io.disconnect();
      clearInterval(t);
    };
  }, [n, ir]);

  return (
    <section aria-roledescription="carrusel" aria-label={`Promociones vigentes (${n})`} className="relative z-10 -mx-page-margin">
      <div
        ref={pista}
        onScroll={alDeslizar}
        onPointerDown={pausar}
        onPointerEnter={pausar}
        onFocusCapture={pausar}
        onWheel={pausar}
        className="relative flex gap-3 overflow-x-auto snap-x snap-mandatory overscroll-x-contain px-page-margin py-1 scrollbar-none [&::-webkit-scrollbar]:hidden"
      >
        {slides.map((s, i) => (
          <div
            key={i}
            role="group"
            aria-roledescription="promoción"
            aria-label={`${i + 1} de ${n}`}
            className="w-[88%] shrink-0 snap-center flex flex-col *:flex-1"
          >
            {s}
          </div>
        ))}
      </div>

      <div className="mt-2 flex items-center justify-center gap-1">
        {slides.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => {
              pausar();
              ir(i);
            }}
            aria-label={`Ver promoción ${i + 1} de ${n}`}
            aria-current={i === actual}
            className="group p-1.5 cursor-pointer"
          >
            <span
              className={`block h-2 rounded-full transition-all duration-300 ${
                i === actual ? 'w-6 bg-primary' : 'w-2 bg-ink-black/25 group-hover:bg-ink-black/45'
              }`}
            />
          </button>
        ))}
        <span className="ml-1 font-label text-label-sm text-smoke-gray tabular-nums" aria-hidden="true">
          {actual + 1}/{n}
        </span>
      </div>
    </section>
  );
}
