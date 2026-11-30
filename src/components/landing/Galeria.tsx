'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ESCRITORIO, gsap, useGSAP } from './gsap';

export type Foto = { src: string; alt: string; pie: string; jp: string; alto: 'alta' | 'ancha' };

/**
 * Galería del local en carrusel horizontal fijo: la sección se queda clavada y las fotos
 * (marco de papel washi, como polaroid) avanzan con el scroll sobre un sol rojo.
 * Al tocar una foto se abre en grande. En celular (y con "reducir movimiento") es un carrusel
 * normal con el dedo: clavar la pantalla y mover 10 fotos con el scroll era lo más pesado del teléfono.
 */
export function Galeria({ fotos }: { fotos: Foto[] }) {
  const seccion = useRef<HTMLElement>(null);
  const pista = useRef<HTMLDivElement>(null);
  const [abierta, setAbierta] = useState<number | null>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(ESCRITORIO, () => {
        const p = pista.current!;
        gsap.set(p.parentElement, { overflowX: 'visible' });
        const distancia = () => p.scrollWidth - window.innerWidth;
        const mover = gsap.to(p, {
          x: () => -distancia(),
          ease: 'none',
          scrollTrigger: { trigger: seccion.current, pin: true, scrub: 1, start: 'top top', end: () => `+=${distancia()}`, invalidateOnRefresh: true, refreshPriority: 1 },
        });
        // Cada foto entra ladeada y se endereza al llegar al centro; la imagen se acerca.
        gsap.utils.toArray<HTMLElement>('.gal', p).forEach((c, i) => {
          gsap.fromTo(
            c,
            { rotate: i % 2 ? 5 : -5, y: i % 2 ? 40 : -20 },
            { rotate: i % 2 ? 1.5 : -1.5, y: 0, ease: 'none', scrollTrigger: { trigger: c, containerAnimation: mover, start: 'left right', end: 'center center', scrub: true } },
          );
          const img = c.querySelector('.gal-img');
          if (img) {
            gsap.fromTo(img, { scale: 1.35, xPercent: 8 }, { scale: 1, xPercent: 0, ease: 'none', scrollTrigger: { trigger: c, containerAnimation: mover, start: 'left right', end: 'center center', scrub: true } });
          }
        });
        gsap.to('.gal-sol', { xPercent: -40, scale: 1.3, ease: 'none', scrollTrigger: { trigger: seccion.current, start: 'top top', end: () => `+=${distancia()}`, scrub: true } });
      });
      return () => mm.revert();
    },
    { scope: seccion },
  );

  useEffect(() => {
    if (abierta === null) return;
    const tecla = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setAbierta(null);
      if (e.key === 'ArrowRight') setAbierta((i) => (i === null ? i : (i + 1) % fotos.length));
      if (e.key === 'ArrowLeft') setAbierta((i) => (i === null ? i : (i - 1 + fotos.length) % fotos.length));
    };
    window.addEventListener('keydown', tecla);
    document.documentElement.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', tecla);
      document.documentElement.style.overflow = '';
    };
  }, [abierta, fotos.length]);

  const f = abierta === null ? null : fotos[abierta];

  return (
    <section ref={seccion} id="galeria" className="relative h-[100svh] min-h-[600px] overflow-hidden bg-ink-black text-washi flex flex-col justify-center scroll-mt-16">
      <div aria-hidden="true" className="absolute inset-0 bg-seigaiha opacity-30" />
      <div aria-hidden="true" className="gal-sol absolute right-[-10vw] top-1/2 -translate-y-1/2 w-[70vmin] h-[70vmin] rounded-full bg-primary/85" />
      <span aria-hidden="true" lang="ja" className="absolute left-4 bottom-4 font-brush text-[22vmin] leading-none text-washi/[.06] select-none">空間</span>

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 mb-6 md:mb-8 flex items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <span lang="ja" className="font-brush text-xl bg-primary text-washi px-2 py-1 rounded-sm leading-none">空間</span>
            <span className="font-label uppercase tracking-[.25em] text-label-sm text-kintsugi-gold">Galería del lugar</span>
          </div>
          <h2 className="mt-3 font-display text-[clamp(2.2rem,6vw,4.5rem)] leading-[.95] text-washi">Un rincón de Japón</h2>
        </div>
        <span className="hidden md:flex items-center gap-2 font-label text-label-sm text-washi/60">
          Sigue bajando <span className="material-symbols-outlined" aria-hidden="true">arrow_downward</span>
        </span>
        <span className="md:hidden flex items-center gap-1 font-label text-label-sm text-washi/70">
          Desliza <span className="material-symbols-outlined text-title-md" aria-hidden="true">chevron_right</span>
        </span>
      </div>

      <div className="relative z-10 overflow-x-auto no-scrollbar snap-x snap-mandatory">
        <div ref={pista} className="flex w-max items-center gap-6 md:gap-8 px-5 md:px-[max(20px,calc((100vw-72rem)/2+20px))] py-6">
          {fotos.map((foto, i) => (
            <button
              key={foto.src}
              type="button"
              onClick={() => setAbierta(i)}
              data-cursor="Ver"
              aria-label={`Ver foto: ${foto.pie}`}
              className={`gal group snap-center shrink-0 text-left bg-washi text-ink-black p-3 pb-4 rounded-sm border border-kintsugi-gold/70 shadow-[0_24px_50px_-20px_rgba(0,0,0,.85)] ${
                foto.alto === 'alta' ? 'w-[64vw] max-w-[290px]' : 'w-[82vw] max-w-[440px]'
              }`}
            >
              <div className={`relative overflow-hidden rounded-[2px] bg-ink-black ${foto.alto === 'alta' ? 'aspect-[3/4]' : 'aspect-[4/3]'} max-h-[52svh] w-full`}>
                <Image src={foto.src} alt={foto.alt} fill sizes="(max-width: 768px) 82vw, 440px" className="gal-img object-cover transition-transform duration-700 group-hover:scale-110" />
                <span className="absolute top-2 right-2 w-9 h-9 rounded-full bg-ink-black/60 text-washi grid place-items-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">visibility</span>
                </span>
              </div>
              <span className="mt-3 flex items-baseline justify-between gap-3">
                <span className="font-headline text-[15px] md:text-body-md font-bold leading-tight">{foto.pie}</span>
                <span lang="ja" className="font-jp font-bold text-body-sm text-primary shrink-0">{foto.jp}</span>
              </span>
            </button>
          ))}
          <a
            href="#visitanos"
            data-cursor="Ir"
            className="gal snap-center shrink-0 w-[64vw] max-w-[290px] aspect-[3/4] max-h-[60svh] rounded-sm bg-primary border-2 border-kintsugi-gold p-6 flex flex-col items-center justify-center text-center gap-4 shadow-[0_24px_50px_-20px_rgba(0,0,0,.85)]"
          >
            <span lang="ja" className="font-brush text-[28px] leading-none text-washi">いらっしゃいませ</span>
            <span className="font-display text-headline-lg text-washi">Ven a conocerlo</span>
            <span className="material-symbols-outlined text-[40px] text-gold-light" aria-hidden="true">location_on</span>
          </a>
        </div>
      </div>

      {/* Visor a pantalla completa (fuera de la sección fija para que no lo mueva el scroll) */}
      {f &&
        createPortal(
          <div role="dialog" aria-modal="true" aria-label={f.alt} onClick={() => setAbierta(null)} className="fixed inset-0 z-[95] bg-ink-black/95 backdrop-blur-sm flex items-center justify-center p-4">
            <figure className="relative w-full max-w-4xl h-[80svh]" onClick={(e) => e.stopPropagation()}>
              <Image src={f.src} alt={f.alt} fill sizes="100vw" className="object-contain" />
              <figcaption className="absolute -bottom-10 inset-x-0 text-center font-label text-label-lg text-washi">
                {f.pie} <span lang="ja" className="font-jp text-gold-light">· {f.jp}</span>
              </figcaption>
            </figure>
            <button type="button" aria-label="Cerrar" onClick={() => setAbierta(null)} className="absolute top-4 right-4 w-11 h-11 rounded-full border border-kintsugi-gold text-washi flex items-center justify-center">
              <span className="material-symbols-outlined" aria-hidden="true">close</span>
            </button>
            <button
              type="button"
              aria-label="Foto anterior"
              onClick={(e) => {
                e.stopPropagation();
                setAbierta((abierta! - 1 + fotos.length) % fotos.length);
              }}
              className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-primary text-washi flex items-center justify-center"
            >
              <span className="material-symbols-outlined" aria-hidden="true">arrow_back</span>
            </button>
            <button
              type="button"
              aria-label="Foto siguiente"
              onClick={(e) => {
                e.stopPropagation();
                setAbierta((abierta! + 1) % fotos.length);
              }}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-primary text-washi flex items-center justify-center"
            >
              <span className="material-symbols-outlined" aria-hidden="true">chevron_right</span>
            </button>
          </div>,
          document.body,
        )}
    </section>
  );
}
