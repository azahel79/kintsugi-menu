import Image from 'next/image';
import { CuadriculaTienda, type ProductoTienda } from './CuadriculaTienda';

export type DatosTienda = {
  /** Pestaña del menú donde vive la mercancía. */
  href: string;
  /** Toda la mercancía; los primeros 4 son los que se ven antes de desplegar. */
  productos: ProductoTienda[];
};

/** Serif clásica del sistema (Georgia / Noto Serif): no agrega peso de fuentes. */
const SERIF = "[font-family:Georgia,'Times_New_Roman',serif]";

/**
 * "La tiendita": foto oscura del local de fondo, título serif grande y una fila de
 * tarjetas con la foto del producto saliendo por arriba (la segunda va en dorado).
 * Todo sale de la base de datos (pestaña Mercancía del menú).
 */
export function Tiendita({ t }: { t: DatosTienda }) {
  return (
    <section id="tienda" className="relative overflow-clip bg-ink-black text-washi py-20 md:py-28 scroll-mt-16">
      {/* Fondo: el anaquel rojo de la tiendita. Va "sticky" del alto de la pantalla: aunque la
          sección crezca al desplegar toda la mercancía, la foto no se estira (ni se pixelea). */}
      <div aria-hidden="true" className="absolute inset-0">
        <div className="sticky top-0 h-svh overflow-hidden">
          <Image src="/img/landing/anaquel-tienda.webp" alt="" fill sizes="100vw" quality={85} className="object-cover object-center" />
          <div className="absolute inset-0 bg-linear-to-b from-ink-black/80 via-ink-black/35 to-ink-black/80" />
        </div>
      </div>

      <div className="relative mx-auto max-w-6xl px-5">
        <header className="flex flex-col items-center text-center">
          <h2 data-split="palabras" className={`${SERIF} max-w-3xl text-[clamp(2.3rem,6vw,4.4rem)] leading-[1.05] font-normal text-washi [text-shadow:0_4px_18px_rgba(0,0,0,.7)]`}>
            Llévate un antojo de Asia a casa
          </h2>
          <p data-r className="mt-5 max-w-xl font-body text-[1.02rem] md:text-[1.12rem] leading-relaxed font-semibold text-washi [text-shadow:0_2px_10px_rgba(0,0,0,.9)]">
            Gomitas, Pocky, ramune, noodles coreanos y sake de importación — para el antojo después del ramen o para llevar.
          </p>
        </header>

        <CuadriculaTienda productos={t.productos} href={t.href} />
      </div>
    </section>
  );
}
