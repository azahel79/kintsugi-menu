'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

const ENLACES = [
  ['#barra', 'La barra', '厨房'],
  ['#equipo', 'Equipo', '職人'],
  ['#platillos', 'Platillos', '料理'],
  ['#galeria', 'Galería', '空間'],
  ['#tienda', 'Dulcería', '駄菓子'],
  ['#celebra', 'Celebra', '祝'],
  ['#visitanos', 'Visítanos', '場所'],
] as const;

/** Barra superior: transparente sobre la portada, laca negra al bajar. Menú de cortina en celular. */
export function LandingNav() {
  const [abajo, setAbajo] = useState(false);
  const [abierto, setAbierto] = useState(false);

  useEffect(() => {
    // Arriba manda la barra de la portada; esta aparece cuando la portada ya se fue.
    const f = () => setAbajo(window.scrollY > 160);
    f();
    window.addEventListener('scroll', f, { passive: true });
    return () => window.removeEventListener('scroll', f);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = abierto ? 'hidden' : '';
  }, [abierto]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[60] bg-ink-black/95 md:bg-ink-black/90 md:backdrop-blur-md border-b border-kintsugi-gold/40 transition-transform duration-500 ease-[cubic-bezier(.2,0,0,1)] ${
          abajo || abierto ? 'translate-y-0' : '-translate-y-[110%]'
        }`}
      >
        <div className="mx-auto max-w-6xl h-16 px-5 flex items-center justify-between gap-4">
          <a href="#inicio" className="flex items-center gap-1.5 min-w-0" aria-label="Kintsugi, ir al inicio">
            <span lang="ja" className="px-1.5 py-0.5 rounded-sm bg-primary text-on-primary border border-kintsugi-gold/70 font-brush text-body-sm sm:text-body-md leading-tight whitespace-nowrap">
              金継ぎ
            </span>
            <span className="font-display text-headline-md sm:text-headline-lg text-primary leading-none tracking-wide [paint-order:stroke_fill] [-webkit-text-stroke:3px_#F2EEE6]">KINTSUGI</span>
          </a>
          <nav aria-label="Secciones" className="hidden lg:flex items-center gap-7">
            {ENLACES.map(([href, txt, jp]) => (
              <a key={href} href={href} className="group relative flex flex-col items-center font-label text-label-lg text-washi/85 hover:text-washi">
                <span lang="ja" className="font-jp text-[10px] text-kintsugi-gold opacity-0 -translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition">
                  {jp}
                </span>
                {txt}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Link href="/menu" data-magnetic className="inline-flex items-center gap-1.5 whitespace-nowrap px-3 sm:px-4 py-2 rounded-full bg-primary text-on-primary border border-kintsugi-gold font-label text-label-lg shadow-[0_0_18px_-4px_rgba(200,55,45,.8)]">
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">restaurant_menu</span>
              Ver menú
            </Link>
            <button
              type="button"
              aria-label={abierto ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={abierto}
              onClick={() => setAbierto(!abierto)}
              className="lg:hidden w-10 h-10 rounded-full border border-kintsugi-gold/60 flex flex-col items-center justify-center gap-1.5"
            >
              <span className={`block h-0.5 w-5 bg-washi transition ${abierto ? 'translate-y-1 rotate-45' : ''}`} />
              <span className={`block h-0.5 w-5 bg-washi transition ${abierto ? '-translate-y-1 -rotate-45' : ''}`} />
            </button>
          </div>
        </div>
        <span id="ld-progreso" aria-hidden="true" className="absolute left-0 right-0 -bottom-px h-0.5 origin-left scale-x-0 bg-linear-to-r from-[#9c7a16] via-gold-light to-kintsugi-gold" />
      </header>

      {/* Menú de cortina (celular) */}
      <div
        className={`lg:hidden fixed inset-0 z-[55] bg-noren pt-20 px-8 flex flex-col gap-2 transition-[clip-path] duration-500 ease-[cubic-bezier(.65,0,.35,1)] ${
          abierto ? '[clip-path:inset(0_0_0_0)]' : '[clip-path:inset(0_0_100%_0)] pointer-events-none'
        }`}
      >
        {ENLACES.map(([href, txt, jp], i) => (
          <a
            key={href}
            href={href}
            onClick={() => setAbierto(false)}
            style={{ transitionDelay: abierto ? `${150 + i * 60}ms` : '0ms' }}
            className={`flex items-baseline justify-between border-b border-washi/20 py-4 transition duration-500 ${abierto ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
          >
            <span className="font-display text-[34px] text-washi">{txt}</span>
            <span lang="ja" className="font-brush text-headline-lg text-gold-light">{jp}</span>
          </a>
        ))}
      </div>
    </>
  );
}
