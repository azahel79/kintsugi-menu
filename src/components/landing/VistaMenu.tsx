'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

/**
 * Vista previa del menú digital dentro de un celular dibujado.
 *
 * - En celular y tablet: una captura del menú que se desplaza sola con CSS (solo transform,
 *   la mueve la GPU). Cargar el /menu real aquí era meter otra app completa en la página.
 * - En computadora (pantalla grande y mouse): al acercarse la sección se carga el /menu REAL en
 *   un iframe encima de la captura, así se ve "en vivo" lo que el dueño cambie en el panel.
 * Tocarlo siempre abre el menú.
 */
const ANCHO = 390; // ancho de un celular real; se escala para caber en el marco
const ALTO = 844;
const ESCRITORIO = '(min-width: 1024px) and (pointer: fine) and (prefers-reduced-motion: no-preference)';

export function VistaMenu() {
  const marco = useRef<HTMLDivElement>(null);
  const iframe = useRef<HTMLIFrameElement>(null);
  const [escala, setEscala] = useState(0.7);
  const [cargar, setCargar] = useState(false);
  const [listo, setListo] = useState(false);

  // Escala el iframe al ancho de la pantalla del celular dibujado.
  useEffect(() => {
    const el = marco.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setEscala(e.contentRect.width / ANCHO));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Solo en computadora: carga el menú real cuando la sección se acerca y lo recorre mientras se ve.
  useEffect(() => {
    const el = marco.current;
    if (!el || !window.matchMedia(ESCRITORIO).matches) return;
    let visible = false;
    let raf = 0;
    let bajando = true;
    let pausa = 0;

    const paso = (t: number) => {
      if (!visible) return; // se reanuda al volver a verse
      raf = requestAnimationFrame(paso);
      if (t < pausa) return;
      const w = iframe.current?.contentWindow;
      const doc = w?.document?.scrollingElement;
      if (!w || !doc) return;
      const max = doc.scrollHeight - doc.clientHeight;
      if (max <= 0) return;
      const y = doc.scrollTop + (bajando ? 1.2 : -6);
      if (y >= max) {
        bajando = false;
        pausa = t + 1800;
      } else if (y <= 0) {
        bajando = true;
        pausa = t + 2500;
      }
      w.scrollTo(0, Math.max(0, Math.min(max, y)));
    };

    const io = new IntersectionObserver(
      ([e]) => {
        const antes = visible;
        visible = e.isIntersecting;
        if (visible) setCargar(true);
        if (visible && !antes) raf = requestAnimationFrame(paso);
      },
      { rootMargin: '200px 0px' },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="relative mx-auto w-[min(78vw,300px)]">
      {/* Celular */}
      <div className="relative rounded-[46px] bg-ink-black p-[10px] shadow-[0_40px_80px_-20px_rgba(0,0,0,.8),inset_0_0_0_2px_rgba(201,162,39,.55)]">
        <span aria-hidden="true" className="absolute left-1/2 top-[14px] -translate-x-1/2 z-20 w-24 h-6 rounded-full bg-ink-black" />
        <div ref={marco} className="relative overflow-hidden rounded-[36px] bg-washi" style={{ aspectRatio: `${ANCHO} / ${ALTO}` }}>
          {/* Captura del menú que se desplaza sola (en computadora queda debajo mientras carga el real) */}
          <div aria-hidden="true" className="absolute inset-x-0 top-0 animate-[recorrer-menu_26s_ease-in-out_infinite] motion-reduce:animate-none will-change-transform">
            <Image src="/img/landing/menu-vista.webp" alt="" width={390} height={2056} sizes="300px" className="w-full h-auto" />
          </div>
          {cargar && (
            <iframe
              ref={iframe}
              src="/menu"
              title="Vista previa del menú digital de Kintsugi"
              tabIndex={-1}
              onLoad={(e) => {
                // sin barra de scroll dentro del celular dibujado
                // (hoja de estilo aparte: tocar el <html> del menú rompería su hidratación)
                const doc = e.currentTarget.contentDocument;
                if (doc?.head && !doc.getElementById('sin-barra')) {
                  const css = doc.createElement('style');
                  css.id = 'sin-barra';
                  css.textContent = 'html{scrollbar-width:none}html::-webkit-scrollbar{display:none}';
                  doc.head.appendChild(css);
                }
                setListo(true);
              }}
              className={`absolute left-0 top-0 origin-top-left border-0 pointer-events-none transition-opacity duration-500 ${listo ? 'opacity-100' : 'opacity-0'}`}
              style={{ width: ANCHO, height: ALTO, transform: `scale(${escala})` }}
            />
          )}
          {/* tocar el celular abre el menú de verdad */}
          <Link href="/menu" aria-label="Abrir el menú digital" data-cursor="Abrir" className="absolute inset-0 z-10" />
        </div>
      </div>
      {/* Etiqueta "en vivo" */}
      <span className="absolute -top-3 -right-4 z-20 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-washi text-ink-black border border-kintsugi-gold font-label text-label-sm shadow-lg rotate-[6deg]">
        <span className="relative flex w-2 h-2">
          <span className="absolute inset-0 rounded-full bg-[#1DA851] animate-ping" />
          <span className="relative w-2 h-2 rounded-full bg-[#1DA851]" />
        </span>
        {listo ? 'En vivo' : 'Tócalo'}
      </span>
    </div>
  );
}
