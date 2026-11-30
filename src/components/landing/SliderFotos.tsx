'use client';

import { Children, useEffect, useRef, useState, type ReactNode } from 'react';

/**
 * Slider de fotos para las tarjetas de eventos. Las fotos llegan ya dibujadas desde el
 * servidor (children), así conservan el efecto kintsugi. Cambia solo cada 5 s mientras
 * está a la vista (se pausa con el mouse encima), con flechas, puntitos y deslizando el dedo.
 */
export function SliderFotos({ children, titulos }: { children: ReactNode; titulos: string[] }) {
  const fotos = Children.toArray(children);
  const n = fotos.length;
  const [i, setI] = useState(0);
  const [pausa, setPausa] = useState(false);
  const [visible, setVisible] = useState(false);
  const caja = useRef<HTMLDivElement>(null);
  const inicioX = useRef<number | null>(null);

  const ir = (k: number) => setI(((k % n) + n) % n);

  useEffect(() => {
    const el = caja.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (n < 2 || pausa || !visible || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = window.setTimeout(() => setI((x) => (x + 1) % n), 5000);
    return () => window.clearTimeout(t);
  }, [i, n, pausa, visible]);

  if (!n) return null;

  return (
    <div
      ref={caja}
      role="region"
      aria-roledescription="carrusel"
      aria-label="Fotos de eventos"
      className="relative w-full max-w-xl"
      onMouseEnter={() => setPausa(true)}
      onMouseLeave={() => setPausa(false)}
      onPointerDown={(e) => (inicioX.current = e.clientX)}
      onPointerUp={(e) => {
        if (inicioX.current === null) return;
        const dx = e.clientX - inicioX.current;
        inicioX.current = null;
        if (Math.abs(dx) > 40) ir(i + (dx < 0 ? 1 : -1));
      }}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') ir(i + 1);
        if (e.key === 'ArrowLeft') ir(i - 1);
      }}
    >
      {/* Marco de papel washi; las fotos se apilan y se cruzan */}
      <div className="relative aspect-[5/4] bg-washi p-2 pb-3 rounded-sm shadow-[0_18px_30px_-10px_rgba(0,0,0,.65)] rotate-[-1.5deg] touch-pan-y select-none">
        <div className="relative w-full h-full">
          {fotos.map((f, k) => (
            <div
              key={k}
              aria-hidden={k !== i}
              aria-roledescription="foto"
              aria-label={`${k + 1} de ${n}: ${titulos[k] ?? ''}`}
              className={`absolute inset-0 transition-[opacity,transform] duration-700 ease-[cubic-bezier(.2,0,0,1)] ${
                k === i ? 'opacity-100 scale-100 z-10' : 'opacity-0 scale-[1.04] z-0 pointer-events-none'
              }`}
            >
              {f}
            </div>
          ))}
        </div>
      </div>

      {n > 1 && (
        <>
          {(['izq', 'der'] as const).map((lado) => (
            <button
              key={lado}
              type="button"
              onClick={() => ir(i + (lado === 'der' ? 1 : -1))}
              aria-label={lado === 'der' ? 'Foto siguiente' : 'Foto anterior'}
              className={`absolute top-1/2 -translate-y-1/2 ${lado === 'der' ? '-right-3 md:-right-5' : '-left-3 md:-left-5'} z-20 w-11 h-11 rounded-full bg-ink-black/85 text-washi border border-kintsugi-gold/70 grid place-items-center shadow-lg hover:bg-primary transition-colors cursor-pointer`}
            >
              <span className={`material-symbols-outlined text-title-lg ${lado === 'izq' ? 'rotate-180' : ''}`} aria-hidden="true">chevron_right</span>
            </button>
          ))}
          <div className="mt-5 flex justify-center gap-2">
            {fotos.map((_, k) => (
              <button
                key={k}
                type="button"
                onClick={() => ir(k)}
                aria-label={`Ver foto ${k + 1}`}
                aria-current={k === i}
                className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${k === i ? 'w-8 bg-gold-light' : 'w-2.5 bg-washi/50 hover:bg-washi'}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
