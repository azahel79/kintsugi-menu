'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { ScrollTrigger } from './gsap';

export type ProductoTienda = {
  id: string;
  nombre: string;
  sub: string;
  categoria: string;
  kanji: string;
  precio: string;
  img: string | null;
  disponible: boolean;
};

const VISIBLES = 4;

/**
 * Tarjetas de la tiendita. De entrada se ven 4; "Ver toda la mercancía" despliega
 * el resto ahí mismo (con una cascada suave) y "Ver menos" las vuelve a guardar.
 */
export function CuadriculaTienda({ productos, href }: { productos: ProductoTienda[]; href: string }) {
  const [abierto, setAbierto] = useState(false);
  const lista = useRef<HTMLUListElement>(null);
  const primera = useRef(true);
  const resto = productos.length - VISIBLES;
  const vistos = abierto ? productos : productos.slice(0, VISIBLES);

  // La página cambió de alto: las animaciones de scroll de abajo deben recalcular sus posiciones.
  useEffect(() => {
    if (primera.current) {
      primera.current = false;
      return;
    }
    // Al guardar, la lista se encoge: regresa la vista al inicio de las tarjetas
    // (si no, el scroll se queda abajo y aparece en la sección siguiente).
    if (!abierto && lista.current) {
      const destino = lista.current.getBoundingClientRect().top + window.scrollY - 160;
      if (window.kintsugiLenis) {
        window.kintsugiLenis.resize();
        window.kintsugiLenis.scrollTo(destino, { immediate: true, force: true });
      } else {
        window.scrollTo({ top: destino, behavior: 'instant' });
      }
    }
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 80);
    return () => window.clearTimeout(id);
  }, [abierto]);

  return (
    <>
      <ul
        ref={lista}
        id="lista-tienda"
        className="mt-16 md:mt-20 mx-auto max-w-5xl grid grid-cols-2 lg:grid-cols-4 gap-x-3 sm:gap-x-5 lg:gap-x-6 gap-y-20 pt-16"
      >
        {vistos.map((p, i) => (
          <li
            key={p.id}
            data-r={i < VISIBLES ? '' : undefined}
            className={i < VISIBLES ? '' : 'animate-[subir_.55s_cubic-bezier(.2,0,0,1)_both] motion-reduce:animate-none'}
            style={i < VISIBLES ? undefined : { animationDelay: `${Math.min(i - VISIBLES, 12) * 45}ms` }}
          >
            <Tarjeta p={p} oro={i === 1} />
          </li>
        ))}
      </ul>

      {/* Sin data-r: este bloque cambia de lugar al desplegar y debe verse siempre */}
      <div className="mt-14 flex flex-col sm:flex-row items-center justify-center gap-4">
        {resto > 0 && (
          <button
            type="button"
            onClick={() => setAbierto((v) => !v)}
            aria-expanded={abierto}
            aria-controls="lista-tienda"
            data-magnetic
            className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-kintsugi-gold text-ink-black font-label text-label-lg font-bold shadow-[0_14px_30px_-12px_rgba(0,0,0,.8)] hover:bg-gold-light transition-colors cursor-pointer"
          >
            {abierto ? 'Ver menos' : 'Ver toda la mercancía'}
            {!abierto && <span className="px-2 py-0.5 rounded-full bg-ink-black text-gold-light text-label-sm tabular-nums">+{resto}</span>}
            <span className={`material-symbols-outlined text-title-md transition-transform duration-300 ${abierto ? 'rotate-180' : ''}`} aria-hidden="true">
              expand_more
            </span>
          </button>
        )}
        <Link href={href} className="inline-flex items-center gap-1 font-label text-label-md font-bold text-washi [text-shadow:0_2px_8px_rgba(0,0,0,.9)] hover:text-gold-light transition-colors">
          Abrir en el menú digital
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">chevron_right</span>
        </Link>
      </div>
    </>
  );
}

function Tarjeta({ p, oro }: { p: ProductoTienda; oro: boolean }) {
  return (
    <Link
      href={`/platillo/${p.id}`}
      data-cursor="Ver"
      className={`group relative flex flex-col items-center h-full rounded-[22px] px-3 sm:px-4 pt-[5.5rem] sm:pt-24 pb-4 text-center shadow-[0_24px_40px_-18px_rgba(0,0,0,.9)] transition-transform duration-300 hover:-translate-y-1.5 ${
        oro ? 'bg-kintsugi-gold text-washi' : 'bg-washi text-ink-black'
      }`}
    >
      {/* Foto rectangular (como el empaque) saliendo de la tarjeta */}
      <span className="absolute left-1/2 -top-14 sm:-top-16 -translate-x-1/2 w-[5.5rem] h-[7.33rem] sm:w-28 sm:h-[9.33rem] rounded-md overflow-hidden bg-ink-black shadow-[0_16px_24px_-8px_rgba(0,0,0,.85)] transition-transform duration-500 group-hover:-rotate-3 group-hover:scale-105">
        {p.img ? (
          <Image src={p.img} alt={p.nombre} fill sizes="112px" className={`object-cover ${p.disponible ? '' : 'grayscale'}`} />
        ) : (
          <span lang="ja" aria-hidden="true" className="absolute inset-0 bg-noren grid place-items-center font-jp font-black text-[2.6rem] text-washi">
            {p.kanji}
          </span>
        )}
        {!p.disponible && (
          <span className="absolute inset-x-0 bottom-0 py-0.5 bg-ink-black/85 font-label text-[10px] font-bold text-washi">Agotado</span>
        )}
      </span>

      <h3 className="font-label font-bold text-[.95rem] sm:text-[1.05rem] leading-tight text-balance min-h-[2.6em] flex items-center">{p.nombre}</h3>

      <span aria-hidden="true" className={`mt-3 h-px w-full ${oro ? 'bg-washi/40' : 'bg-ink-black/15'}`} />
      <p className={`mt-2.5 w-full flex items-center justify-center gap-2 whitespace-nowrap font-label text-[11px] font-semibold ${oro ? 'text-washi/90' : 'text-ink-black/60'}`}>
        {p.sub && <span className="truncate">{p.sub}</span>}
        {p.sub && <span aria-hidden="true" className={`hidden sm:block w-1 h-1 shrink-0 rounded-full ${oro ? 'bg-washi' : 'bg-ink-black/60'}`} />}
        <span className={`truncate ${p.sub ? 'hidden sm:block' : ''}`}>{p.categoria}</span>
      </p>
      <span aria-hidden="true" className={`mt-2.5 h-px w-full ${oro ? 'bg-washi/40' : 'bg-ink-black/15'}`} />

      <div className="mt-auto pt-4 w-full flex items-center justify-between">
        <span className={`font-label font-bold text-[1.05rem] sm:text-[1.2rem] tabular-nums ${p.disponible ? '' : 'line-through opacity-60'}`}>{p.precio}</span>
        <span
          aria-hidden="true"
          className={`w-7 h-7 rounded-md grid place-items-center transition-transform group-hover:scale-110 ${oro ? 'bg-washi text-kintsugi-gold' : 'bg-kintsugi-gold text-washi'}`}
        >
          <span className="material-symbols-outlined text-[20px] leading-none transition-transform group-hover:translate-x-0.5">chevron_right</span>
        </span>
      </div>
    </Link>
  );
}
