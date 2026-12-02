import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { SakuraPetals } from '@/components/anim/SakuraPetals';
import { LogoFacebook, LogoInstagram, LogoTikTok, LogoWhatsApp } from '@/components/menu/LogosRedes';
import { Animaciones } from './Animaciones';
import { Cursor } from './Cursor';
import { Equipo } from './Equipo';
import { Galeria, type Foto } from './Galeria';
import { LandingNav } from './LandingNav';
import { CINTAS } from './cintas';
import { Marquee } from './Marquee';
import { VistaMenu } from './VistaMenu';
import { Platillos } from './Platillos';
import { Preloader } from './Preloader';
import { SliderFotos } from './SliderFotos';
import { SmoothScroll } from './SmoothScroll';
import { Tiendita, type DatosTienda } from './Tiendita';

export type DatosLanding = {
  lema: string;
  horario: string[];
  direccion: string;
  whatsapp: string | null;
  facebook: string | null;
  instagram: string | null;
  tiktok: string | null;
  mascota: string;
  reservar: string | null;
  /** WhatsApp con mensaje para cotizar un evento a domicilio. */
  domicilio: string | null;
  /** Mercancía del menú (null si todavía no hay). */
  tienda: DatosTienda | null;
};

const MAPA_EMBED = 'https://maps.google.com/maps?q=19.589857,-96.9440088&z=17&hl=es&output=embed';
const MAPA_LINK = 'https://maps.app.goo.gl/Mp7kdUVQxBm7Gybj8';
const F = (n: string) => `/img/landing/${n}.webp`;

const GALERIA: Foto[] = [
  { src: F('interior-ola'), alt: 'Interior de Kintsugi con la gran ola de Kanagawa, barra roja y faroles', pie: 'La gran ola nos recibe', jp: '波', alto: 'ancha' },
  { src: F('farol-gato'), alt: 'Farol de papel con un maneki-neko', pie: 'Faroles con maneki-neko', jp: '招き猫', alto: 'alta' },
  { src: F('libro-ghibli-2'), alt: 'Libro Cocina al estilo Ghibli frente al mural de Totoro', pie: 'Cocina al estilo Ghibli', jp: 'ジブリ', alto: 'ancha' },
  { src: F('barra-teteras'), alt: 'Barra con teteras, dulces japoneses y cortinas kabuki', pie: 'Teteras y dulces japoneses', jp: 'お茶', alto: 'alta' },
  { src: F('pez-sakura'), alt: 'Pez dorado en su pecera junto a un cerezo', pie: 'Nuestro pez entre cerezos', jp: '金魚', alto: 'alta' },
  { src: F('fachada-calle'), alt: 'La fachada de Kintsugi vista desde la calle Juárez', pie: 'Juárez 64, Banderilla', jp: '店', alto: 'alta' },
  { src: F('rincon-kabuki'), alt: 'Rincón con lámpara de malla, pecera y cortina con máscaras kabuki', pie: 'Rincón kabuki', jp: '歌舞伎', alto: 'alta' },
  { src: F('lluvia'), alt: 'Vista a la calle en una tarde de lluvia, con papel picado y noren', pie: 'Tardes de lluvia en Banderilla', jp: '雨', alto: 'ancha' },
  { src: F('farol-neko'), alt: 'Farol con gato y luces cálidas en el pasillo', pie: 'Luz cálida al caer la tarde', jp: '提灯', alto: 'alta' },
  { src: F('libro-ghibli'), alt: 'Libro de recetas Ghibli sobre la mesa de madera', pie: 'Recetas que inspiran', jp: '本', alto: 'alta' },
];

/** Secciones de la barra de la portada, repartidas a los lados del sello. */
const NAV_IZQ = [
  ['#barra', 'La barra', '厨房'],
  ['#galeria', 'Galería', '空間'],
  ['#menu-digital', 'Menú digital', '品書き'],
] as const;
const NAV_DER = [
  ['#celebra', 'Celebra', '祝い'],
  ['#visitanos', 'Visítanos', '場所'],
  ['/menu', 'Menú', 'お品書き'],
] as const;

function EnlaceBarra({ href, txt, jp }: { href: string; txt: string; jp: string }) {
  const clase = 'group flex flex-col items-center gap-0.5 font-label text-label-lg text-ink-black hover:text-primary transition-colors';
  const contenido = (
    <>
      <span lang="ja" className="font-jp text-[10px] tracking-[.2em] text-oro-viejo group-hover:text-primary transition-colors">{jp}</span>
      {txt}
    </>
  );
  return href.startsWith('/') ? <Link href={href} className={clase}>{contenido}</Link> : <a href={href} className={clase}>{contenido}</a>;
}

/** Eventos en el local (slider de la tarjeta de arriba). */
const EN_LOCAL = [
  { src: F('cumple'), alt: 'Cumpleaños en Kintsugi: la familia reunida en las mesas de madera' },
  { src: F('cumple-2'), alt: 'Festejo de cumpleaños bajo el papel picado' },
  { src: F('comensales'), alt: 'Grupo grande compartiendo ramen en Kintsugi' },
];

/** Eventos a domicilio (slider de la tarjeta de abajo). */
const A_DOMICILIO = [
  { src: F('domicilio-sushi'), alt: 'Barcos de sushi servidos en una fiesta a domicilio' },
  { src: F('domicilio-ramen'), alt: 'Tazones de ramen listos para servir en un evento' },
  { src: F('domicilio-agua'), alt: 'Vitrolero de agua fresca para los invitados' },
];

/* ---------------- piezas reutilizables ---------------- */

function Etiqueta({ kanji, texto }: { kanji: string; texto: string }) {
  return (
    <div data-r className="flex items-center gap-3">
      <span lang="ja" className="font-brush text-xl bg-primary text-washi px-2 py-1 rounded-sm leading-none shadow-md">{kanji}</span>
      <span className="font-label uppercase tracking-[.25em] text-label-sm text-kintsugi-gold">{texto}</span>
      <span aria-hidden="true" className="h-px w-16 bg-linear-to-r from-kintsugi-gold to-transparent" />
    </div>
  );
}

function MarcaAgua({ kanji, clase }: { kanji: string; clase: string }) {
  return (
    <span aria-hidden="true" lang="ja" data-parallax="-35" className={`pointer-events-none select-none absolute font-brush leading-none ${clase}`}>
      {kanji}
    </span>
  );
}

/** Grieta dorada que cruza la sección y se dibuja con el scroll. */
function Grieta({ clase = '' }: { clase?: string }) {
  return (
    <svg viewBox="0 0 1200 60" preserveAspectRatio="none" aria-hidden="true" className={`w-full h-10 overflow-visible ${clase}`}>
      <path data-draw d="M0 32 L130 28 L170 40 L260 22 L330 30 L360 18 L470 34 L560 26 L600 44 L700 24 L790 30 L840 16 L930 34 L1010 26 L1060 38 L1200 30" fill="none" stroke="#C9A227" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
      <path data-draw d="M360 18 L380 2 M600 44 L622 58 M840 16 L858 4" fill="none" stroke="#E8C766" strokeWidth="2" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

function Boton({ href, children, variante = 'rojo', externo = false, cursor }: { href: string; children: ReactNode; variante?: 'rojo' | 'oro' | 'verde'; externo?: boolean; cursor?: string }) {
  const estilos = {
    rojo: 'bg-primary text-on-primary border-kintsugi-gold shadow-[0_0_24px_-6px_rgba(200,55,45,.9)]',
    oro: 'bg-transparent text-washi border-kintsugi-gold hover:bg-kintsugi-gold/15',
    verde: 'bg-[#1DA851] text-white border-[#1DA851]',
  }[variante];
  const clase = `group relative inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full border-2 font-label text-label-lg overflow-hidden transition-colors ${estilos}`;
  const brillo = <span aria-hidden="true" className="absolute inset-y-0 -left-1/3 w-1/3 bg-linear-to-r from-transparent via-white/30 to-transparent animate-sheen" />;
  return externo ? (
    <a href={href} target="_blank" rel="noopener noreferrer" data-magnetic data-cursor={cursor} className={clase}>
      {brillo}
      {children}
    </a>
  ) : (
    <Link href={href} data-magnetic data-cursor={cursor} className={clase}>
      {brillo}
      {children}
    </Link>
  );
}


/** Tarjeta de eventos: texto en papel washi y un slider de fotos sobre tela roja. */
function TarjetaFiesta({
  fotos,
  jp,
  titulo,
  texto,
  detalle,
  etiqueta,
  icono,
  boton,
  enlace,
  sello,
  invertida = false,
}: {
  fotos: { src: string; alt: string }[];
  jp: string;
  titulo: string;
  texto: string;
  detalle: string;
  etiqueta: string;
  icono: string;
  boton: string;
  enlace: string | null;
  sello: string;
  invertida?: boolean;
}) {
  return (
    <article className={`grid md:grid-cols-[1fr_1.25fr] rounded-md overflow-hidden border-2 border-kintsugi-gold/70 shadow-[0_30px_70px_-30px_rgba(0,0,0,.9)] ${invertida ? 'md:grid-cols-[1.25fr_1fr]' : ''}`}>
      <div className={`bg-washi text-ink-black p-7 md:p-10 lg:p-12 flex flex-col justify-center items-center text-center gap-4 ${invertida ? 'md:order-2' : ''}`}>
        <span data-r data-scramble lang="ja" className="font-jp font-bold text-body-md tracking-[.35em] text-primary">{jp}</span>
        <h3 data-split="palabras" className="font-display text-[clamp(1.9rem,4vw,3rem)] leading-[.95] text-ink-black">{titulo}</h3>
        <span data-r aria-hidden="true" className="h-0.5 w-20 bg-linear-to-r from-transparent via-kintsugi-gold to-transparent" />
        <p data-r className="max-w-md font-body font-semibold text-[1.05rem] leading-relaxed text-ink-black">{texto}</p>
        <p data-r className="max-w-md font-body text-body-md leading-relaxed text-ink-black/70">{detalle}</p>
        {enlace && (
          <a
            data-r
            href={enlace}
            target="_blank"
            rel="noopener noreferrer"
            data-magnetic
            data-cursor="Hola"
            className="mt-2 inline-flex items-center gap-2 px-6 py-3 rounded-sm bg-[#1DA851] text-white border border-[#1DA851] font-label text-label-lg font-bold shadow-[0_10px_24px_-10px_rgba(29,168,81,.9)] hover:bg-[#178a43] transition-colors"
          >
            <LogoWhatsApp />
            {boton}
          </a>
        )}
      </div>

      {/* Panel rojo: se desenrolla como tela; las fotos (partidas en dos y reparadas con oro) van en un slider */}
      <div
        data-desenrollar={invertida ? 'der' : 'izq'}
        className={`relative bg-noren min-h-[320px] md:min-h-[440px] px-7 md:px-10 pt-8 md:pt-10 pb-20 flex items-center justify-center ${invertida ? 'md:order-1' : ''}`}
      >
        <div aria-hidden="true" className="absolute inset-0 bg-seigaiha opacity-40" />
        <div data-caer className="relative w-full flex justify-center">
          <SliderFotos titulos={fotos.map((f) => f.alt)}>
            {fotos.map((f, i) => (
              <FotoKintsugi key={f.src} src={f.src} alt={f.alt} sizes="(min-width:768px) 560px, 90vw" variante={i % 2} className="absolute inset-0" />
            ))}
          </SliderFotos>
        </div>
        <span data-sello className="absolute left-4 bottom-4 z-10 inline-flex items-center gap-2 px-3 py-1.5 rounded-sm bg-ink-black/85 border border-kintsugi-gold/60 font-label text-label-md font-bold text-washi">
          <span className="material-symbols-outlined text-title-md text-gold-light" aria-hidden="true">{icono}</span>
          {etiqueta}
          <span lang="ja" className="font-brush text-gold-light">{sello}</span>
        </span>
      </div>
    </article>
  );
}

/** Grietas para partir las fotos en dos (puntos en % de la foto, de arriba a abajo). */
const GRIETAS = [
  [[58, 0], [52, 14], [60, 27], [47, 41], [55, 55], [44, 68], [51, 82], [42, 100]],
  [[40, 0], [47, 12], [38, 26], [52, 39], [43, 52], [57, 66], [48, 80], [60, 100]],
] as const;
const RAMITAS = ['M60 27 L68 31 M47 41 L39 45 M44 68 L36 71', 'M38 26 L30 29 M52 39 L61 36 M57 66 L66 70'];

/**
 * Foto partida en dos por una grieta, como un tazón roto. Con el scroll los pedazos se juntan
 * y la grieta se rellena de oro (kintsugi). Sin animaciones, se ve ya reparada.
 */
function FotoKintsugi({ src, alt, sizes, variante = 0, className = '' }: { src: string; alt: string; sizes: string; variante?: number; className?: string }) {
  const g = GRIETAS[variante % GRIETAS.length];
  const linea = g.map(([x, y]) => `${x}% ${y}%`).join(', ');
  const reves = [...g].reverse().map(([x, y]) => `${x}% ${y}%`).join(', ');
  const izquierda = `polygon(0% 0%, ${linea}, 0% 100%)`;
  const derecha = `polygon(${g[0][0]}% 0%, 100% 0%, 100% 100%, ${reves})`;
  const trazo = 'M' + g.map(([x, y]) => `${x} ${y}`).join(' L');
  return (
    <div data-kintsugi className={`overflow-visible ${className}`}>
      <div data-pieza className="absolute inset-0 overflow-hidden rounded-[2px]" style={{ clipPath: izquierda }}>
        <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" />
      </div>
      <div data-pieza aria-hidden="true" className="absolute inset-0 overflow-hidden rounded-[2px]" style={{ clipPath: derecha }}>
        <Image src={src} alt="" fill sizes={sizes} className="object-cover" />
      </div>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" className="absolute inset-0 w-full h-full overflow-visible pointer-events-none drop-shadow-[0_0_4px_rgba(232,199,102,.9)]">
        <path data-grieta-oro d={trazo} fill="none" stroke="#E8C766" strokeWidth="1.4" strokeLinejoin="round" strokeLinecap="round" />
        <path data-grieta-oro d={RAMITAS[variante % RAMITAS.length]} fill="none" stroke="#C9A227" strokeWidth="0.9" strokeLinecap="round" />
      </svg>
      {Array.from({ length: 8 }, (_, i) => (
        <span
          key={i}
          data-chispa
          aria-hidden="true"
          className="absolute w-1.5 h-1.5 rounded-full bg-gold-light opacity-0 shadow-[0_0_8px_2px_rgba(232,199,102,.8)]"
          style={{ left: `${g[2 + (i % 4)][0]}%`, top: `${g[2 + (i % 4)][1]}%` }}
        />
      ))}
    </div>
  );
}

/* ---------------- página ---------------- */

export function Landing({ d }: { d: DatosLanding }) {
  return (
    <div className="relative bg-ink-black text-washi overflow-x-clip">
      <Preloader />
      <SmoothScroll />
      <Animaciones />
      <Cursor />
      <LandingNav />
      <div aria-hidden="true" className="fixed inset-0 z-40 pointer-events-none">
        <SakuraPetals cantidad={22} className="w-full h-full" />
      </div>

      {/* ============ 1. PORTADA: el panda al centro, el local a los lados ============ */}
      <section id="inicio" className="relative min-h-[100svh] flex flex-col bg-ink-black">
        <h1 className="sr-only">Kintsugi · Cocina japonesa en Banderilla, Veracruz</h1>

        {/* Barra: redes · secciones | sello | secciones · nombre */}
        <div className="relative z-30 bg-washi text-ink-black border-b-2 border-kintsugi-gold">
          <div className="mx-auto max-w-7xl h-[72px] md:h-24 px-3 sm:px-5 grid grid-cols-[1fr_5rem_1fr] md:grid-cols-[1fr_7rem_1fr] items-center gap-2 lg:gap-4">
            <div data-hero-item className="flex items-center gap-6 xl:gap-10 min-w-0">
              <div className="flex flex-col gap-1">
                <span className="hidden md:block font-label text-[10px] tracking-[.3em] uppercase text-oro-viejo">Síguenos</span>
                <div className="flex gap-1 sm:gap-1.5">
                  {d.facebook && <a href={d.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="w-7 h-7 sm:w-8 sm:h-8 rounded-sm bg-[#1877F2] text-white flex items-center justify-center hover:-translate-y-0.5 transition-transform"><LogoFacebook /></a>}
                  {d.instagram && <a href={d.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="w-7 h-7 sm:w-8 sm:h-8 rounded-sm bg-[linear-gradient(45deg,#FEDA75_0%,#FA7E1E_25%,#D62976_55%,#962FBF_80%,#4F5BD5_100%)] text-white flex items-center justify-center hover:-translate-y-0.5 transition-transform"><LogoInstagram /></a>}
                  {d.tiktok && <a href={d.tiktok} target="_blank" rel="noopener noreferrer" aria-label="TikTok" className="w-7 h-7 sm:w-8 sm:h-8 rounded-sm bg-white border border-ink-black/15 flex items-center justify-center hover:-translate-y-0.5 transition-transform"><LogoTikTok /></a>}
                  {d.whatsapp && <a href={d.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="w-7 h-7 sm:w-8 sm:h-8 rounded-sm bg-[#1DA851] text-white flex items-center justify-center hover:-translate-y-0.5 transition-transform"><LogoWhatsApp /></a>}
                </div>
              </div>
              <nav aria-label="Secciones" className="hidden lg:flex items-center gap-6 xl:gap-9 ml-auto">
                {NAV_IZQ.map(([href, txt, jp]) => <EnlaceBarra key={href} href={href} txt={txt} jp={jp} />)}
              </nav>
            </div>
            <div aria-hidden="true" />
            <div data-hero-item className="flex items-center justify-end gap-6 xl:gap-10 min-w-0">
              <nav aria-label="Más secciones" className="hidden lg:flex items-center gap-6 xl:gap-9 mr-auto">
                {NAV_DER.map(([href, txt, jp]) => <EnlaceBarra key={href} href={href} txt={txt} jp={jp} />)}
              </nav>
              <a href="#inicio" className="flex flex-col items-end leading-none" aria-label="Kintsugi, inicio">
                <span className="font-display text-[22px] sm:text-headline-md md:text-headline-lg text-primary tracking-wide [paint-order:stroke_fill] [-webkit-text-stroke:2px_#C9A227]">KINTSUGI</span>
                <span className="mt-1 font-label text-[9px] sm:text-[10px] tracking-[.28em] uppercase text-oro-viejo">Cocina japonesa</span>
              </a>
            </div>
          </div>
          {/* Sello colgante con el nombre en japonés */}
          <div aria-hidden="true" className="absolute inset-x-0 top-0 flex justify-center pointer-events-none">
            <div data-hero-tab className="w-20 md:w-28 pt-2 pb-3 md:pt-3 md:pb-4 bg-primary border-x-2 border-b-2 border-kintsugi-gold rounded-b-sm shadow-[0_14px_30px_-8px_rgba(0,0,0,.7)] flex flex-col items-center gap-2">
              <span lang="ja" className="flex flex-col items-center font-brush text-[26px] md:text-[38px] leading-[1.05] text-washi [text-shadow:0_2px_0_#7a1b14]">
                {['金', '継', 'ぎ'].map((c) => <span key={c}>{c}</span>)}
              </span>
              <span lang="ja" className="w-7 h-7 md:w-9 md:h-9 rounded-[3px] bg-kintsugi-gold text-ink-black grid grid-cols-2 place-items-center content-center font-brush text-[9px] md:text-[11px] leading-none">
                {['日', '本', '料', '理'].map((c) => <span key={c}>{c}</span>)}
              </span>
            </div>
          </div>
        </div>

        {/* Escenario */}
        <div className="relative flex-1 min-h-[480px] md:min-h-[560px]">
          {/* Fotos del local a los costados */}
          <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
            <div data-hero-bg className="absolute inset-y-0 left-0 w-1/2 will-change-transform">
              <Image src={F('interior-ola')} alt="" fill priority sizes="50vw" className="object-cover saturate-[.35]" />
            </div>
            <div data-hero-bg className="absolute inset-y-0 right-0 w-1/2 will-change-transform">
              <Image src={F('farol-neko')} alt="" fill priority sizes="50vw" className="object-cover saturate-[.35]" />
            </div>
            <div className="absolute inset-0 bg-ink-black/60" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,#141414_18%,rgba(20,20,20,.75)_42%,transparent_72%)]" />
            <div className="absolute inset-0 bg-linear-to-b from-ink-black/50 via-transparent to-ink-black/70" />
          </div>

          {/* Nombre en japonés, enorme, a los lados */}
          <div data-hero-contenido className="absolute inset-0 z-10 flex items-center justify-between px-2 sm:px-6 lg:px-[6vw] pointer-events-none">
            <div className="flex items-center gap-3 lg:gap-5">
              <p aria-hidden="true" lang="ja" className="flex flex-col font-brush leading-[1.02] text-[clamp(3.2rem,9.5vw,9rem)] text-gold-light [text-shadow:0_6px_28px_rgba(0,0,0,.65)]">
                {['金', '継', 'ぎ'].map((c) => <span key={c} data-hero-kanji className="block">{c}</span>)}
              </p>
              <div data-hero-item className="hidden md:flex flex-col items-center gap-2">
                {['一', '期', '一', '会'].map((c, i) => (
                  <span key={i} lang="ja" className="w-10 h-10 lg:w-11 lg:h-11 rounded-full border border-kintsugi-gold/70 bg-ink-black/40 grid place-items-center font-jp text-[15px] text-washi">{c}</span>
                ))}
              </div>
              <p data-hero-item className="hidden xl:block max-w-[9rem] font-label text-[11px] leading-relaxed tracking-[.28em] uppercase text-washi/75">
                Cocina japonesa en Banderilla
              </p>
            </div>
            <div className="flex items-center gap-3 lg:gap-5">
              <p data-hero-item className="hidden xl:block max-w-[9rem] text-right font-label text-[11px] leading-relaxed tracking-[.28em] uppercase text-washi/75">
                Reparado con oro, servido con alma
              </p>
              <div data-hero-item className="hidden md:flex flex-col items-center gap-2">
                {['心', 'を', '込', 'め', 'て'].map((c, i) => (
                  <span key={i} lang="ja" className="w-10 h-10 lg:w-11 lg:h-11 rounded-full border border-kintsugi-gold/70 bg-ink-black/40 grid place-items-center font-jp text-[15px] text-washi">{c}</span>
                ))}
              </div>
              <p aria-hidden="true" lang="ja" className="flex flex-col font-brush leading-[1.02] text-[clamp(3.2rem,9.5vw,9rem)] text-gold-light [text-shadow:0_6px_28px_rgba(0,0,0,.65)]">
                {['料', '理'].map((c) => <span key={c} data-hero-kanji className="block">{c}</span>)}
              </p>
            </div>
          </div>

          {/* El panda, al centro, como el tazón del cartel */}
          <div className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none">
            <div className="flex flex-col items-center gap-6 lg:translate-y-[20%]">
              <div data-hero-plato className="relative">
                <div className="plato-giro relative">
                  <span aria-hidden="true" className="absolute -inset-[14%] rounded-full bg-[radial-gradient(circle,rgba(200,55,45,.45),transparent_65%)] animate-[latir_4s_ease-in-out_infinite]" />
                  <span aria-hidden="true" className="absolute -inset-[5%] rounded-full border-2 border-dashed border-kintsugi-gold/60 animate-[spin_40s_linear_infinite]" />
                  <div className="relative w-[min(62vw,46svh)] md:w-[min(42vw,64svh)] aspect-square rounded-full bg-washi p-[2.4%] shadow-[0_30px_80px_-10px_rgba(0,0,0,.85),inset_0_-6px_14px_rgba(0,0,0,.25)] animate-[flotar_7s_ease-in-out_infinite]">
                    <div className="relative w-full h-full rounded-full overflow-hidden ring-2 ring-kintsugi-gold">
                      <Image src={d.mascota} alt="El panda de Kintsugi comiendo ramen en un tazón reparado con oro" fill priority sizes="(min-width:768px) 42vw, 62vw" className="object-cover object-[50%_42%] scale-[1.08]" />
                    </div>
                    {/* grietas doradas sobre el borde del plato */}
                    <svg viewBox="0 0 100 100" aria-hidden="true" className="absolute inset-0 w-full h-full">
                      <path d="M3 44 L9 47 L8 53 L14 56 M86 20 L91 26 L89 31 L96 35 M60 97 L58 92 L63 89" fill="none" stroke="#C9A227" strokeWidth=".8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                </div>
              </div>
              <div data-hero-item className="md:hidden flex gap-2">
                {['一', '期', '一', '会'].map((c, i) => (
                  <span key={i} lang="ja" className="w-9 h-9 rounded-full border border-kintsugi-gold/70 bg-ink-black/50 grid place-items-center font-jp text-[14px] text-washi">{c}</span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Banda inferior: horario y botones */}
        <div className="relative z-10 bg-washi text-ink-black border-t-2 border-kintsugi-gold">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 py-4 lg:py-0 lg:h-24 flex flex-col md:flex-row md:justify-between lg:grid lg:grid-cols-[1fr_21rem_1fr] items-center gap-3 lg:gap-6">
            <div data-hero-item className="flex items-center gap-3 lg:justify-self-start">
              <span className="material-symbols-outlined text-primary text-title-lg" aria-hidden="true">schedule</span>
              <div className="font-label text-[12px] sm:text-label-md leading-snug">
                {d.horario.map((l) => <p key={l}>{l}</p>)}
              </div>
            </div>
            <div aria-hidden="true" className="hidden lg:block" />
            <div data-hero-item className="flex flex-wrap justify-center gap-2.5 lg:justify-self-end">
              <Boton href="/menu" cursor="Menú">
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">restaurant_menu</span>Ver el menú
              </Boton>
              <a href="#visitanos" data-magnetic className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full border-2 border-kintsugi-gold text-ink-black font-label text-label-lg hover:bg-kintsugi-gold/20 transition-colors">
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">location_on</span>Cómo llegar
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ============ 1b. DE LA BARRA A TU MESA ============ */}
      <section id="barra" className="relative overflow-hidden bg-sumi text-ink-black pt-20 md:pt-28 pb-24 md:pb-32 scroll-mt-16">
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-48 bg-seigaiha opacity-70 [mask-image:linear-gradient(to_bottom,#000,transparent)]" />
        <MarcaAgua kanji="料理" clase="-right-8 top-24 text-[30vmin] text-ink-black/[.04]" />
        <div className="relative mx-auto max-w-6xl px-5">
          <header className="text-center flex flex-col items-center gap-3">
            <p data-r className="flex items-center gap-4">
              <span aria-hidden="true" className="h-px w-10 sm:w-16 bg-linear-to-l from-kintsugi-gold to-transparent" />
              <span lang="ja" className="font-jp font-bold text-[clamp(1.05rem,2.4vw,1.45rem)] tracking-[.35em] text-oro-viejo">心をこめて、一杯ずつ</span>
              <span aria-hidden="true" className="h-px w-10 sm:w-16 bg-linear-to-r from-kintsugi-gold to-transparent" />
            </p>
            <h2 data-split className="font-display text-[clamp(2.2rem,6vw,4.2rem)] leading-[.95] text-primary [text-shadow:0_3px_0_rgba(20,20,20,.08)]">
              De nuestras manos a tu mesa
            </h2>
            <p data-r className="font-label text-label-sm tracking-[.32em] uppercase text-ink-black/55">
              Donde nace cada plato · Donde se queda el recuerdo
            </p>
          </header>
          <Grieta clase="mt-6 max-w-3xl mx-auto" />

          <div className="relative mt-16 md:mt-20 grid md:grid-cols-2 gap-24 md:gap-12 lg:gap-20">
            {/* Hilo dorado que va de la barra al comedor, con el sello 心 en medio */}
            <svg viewBox="0 0 400 140" preserveAspectRatio="none" aria-hidden="true" className="hidden md:block absolute left-[30%] right-[30%] top-[20%] h-36 overflow-visible pointer-events-none z-10">
              <path data-draw d="M0 30 C 110 -10, 150 130, 200 70 S 300 10, 400 110" fill="none" stroke="#C9A227" strokeWidth="2" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
            </svg>
            <span aria-hidden="true" className="hidden md:block absolute left-1/2 top-[20%] translate-y-12 -translate-x-1/2 z-20">
              <span
                lang="ja"
                data-girar="-25"
                className="grid w-20 h-20 lg:w-24 lg:h-24 rounded-full bg-primary border-2 border-kintsugi-gold place-items-center font-jp font-bold text-[30px] lg:text-[36px] text-washi shadow-[0_12px_30px_-8px_rgba(0,0,0,.55)] ring-8 ring-[#ECE6D8]"
              >
                心
              </span>
            </span>

            {(
              [
                {
                  n: '一',
                  jp: '厨房',
                  lado: 'Donde se cocina',
                  titulo: 'La barra',
                  img: F('barra-cocina'),
                  alt: 'La barra de Kintsugi con salsas, palillos, pitaya y el póster del panda al fondo',
                  texto: 'Aquí nace cada tazón. En Kintsugi creemos que un buen ramen comienza mucho antes de llegar a tu mesa. Por eso, nuestro caldo se prepara a fuego lento, permitiendo que cada ingrediente libere su esencia y aporte profundidad a cada cucharada. Los fideos se sirven al momento y cada plato sale con su toque de la casa.',
                },
                {
                  n: '二',
                  jp: '客席',
                  lado: 'Donde se comparte',
                  titulo: 'El comedor',
                  img: F('comedor'),
                  alt: 'El comedor de Kintsugi con mesas de madera, foquitos encendidos y Totoro pintado en la pared',
                  texto: 'Mesas de madera, foquitos encendidos y Totoro cuidando la esquina. Siéntate sin prisa: el ramen llega humeando y la plática se alarga.',
                },
              ] as const
            ).map((l, i) => (
              <article key={l.titulo} className={`relative flex flex-col ${i ? 'md:mt-28' : ''}`}>
                <div className="relative">
                  {/* marco dorado desfasado */}
                  <span aria-hidden="true" className={`absolute inset-0 rounded-sm border-2 border-kintsugi-gold ${i ? '-translate-x-3 translate-y-3' : 'translate-x-3 translate-y-3'}`} />
                  <div data-wipe data-cursor="Ver" className="group relative aspect-[4/3] overflow-hidden rounded-sm shadow-[0_30px_60px_-28px_rgba(20,20,20,.75)]">
                    <div data-wipe-img className="absolute inset-0">
                      <div data-parallax="-8" className="absolute inset-x-0 -inset-y-[8%]">
                        <Image src={l.img} alt={l.alt} fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(.2,0,0,1)] group-hover:scale-[1.06]" />
                      </div>
                    </div>
                    <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-ink-black/45 via-transparent to-transparent" />
                    <span className={`absolute bottom-3 ${i ? 'right-4' : 'left-4'} font-label text-[11px] tracking-[.3em] uppercase text-washi/90`}>{l.lado}</span>
                  </div>
                  {/* pestaña colgante, como un noren chiquito */}
                  <span
                    aria-hidden="true"
                    lang="ja"
                    className={`absolute -top-3 ${i ? 'right-6' : 'left-6'} z-10 w-11 pt-3 pb-2.5 bg-primary border-x-2 border-b-2 border-kintsugi-gold rounded-b-sm shadow-[0_10px_20px_-6px_rgba(0,0,0,.55)] flex flex-col items-center font-jp font-bold text-[15px] leading-tight text-washi origin-top animate-[sway_7s_ease-in-out_infinite]`}
                  >
                    {l.jp.split('').map((c) => <span key={c}>{c}</span>)}
                  </span>
                  {/* sello con el número */}
                  <span
                    aria-hidden="true"
                    lang="ja"
                    className={`absolute -bottom-7 ${i ? 'left-6' : 'right-6'} z-10 w-16 h-16 rounded-full bg-primary border-2 border-kintsugi-gold ring-4 ring-[#ECE6D8] grid place-items-center content-center gap-0.5 text-washi shadow-[0_10px_20px_-6px_rgba(0,0,0,.5)] ${i ? 'rotate-[7deg]' : 'rotate-[-7deg]'}`}
                  >
                    <span className="font-jp text-[9px] tracking-[.2em] leading-none text-gold-light">その</span>
                    <span className="font-brush text-[26px] leading-none">{l.n}</span>
                  </span>
                </div>

                <div className={`mt-12 flex flex-col ${i ? 'md:items-end md:text-right' : ''}`}>
                  <h3 data-split className="font-display text-[clamp(2rem,4vw,2.9rem)] leading-none text-ink-black">{l.titulo}</h3>
                  <p data-r className="mt-4 max-w-md font-body font-semibold text-[1.08rem] md:text-[1.15rem] leading-relaxed text-ink-black">{l.texto}</p>
                </div>
              </article>
            ))}
          </div>

          {/* Remate */}
          <figure data-r className="mt-24 md:mt-28 flex flex-col items-center text-center gap-4">
            <span aria-hidden="true" className="material-symbols-outlined text-kintsugi-gold" style={{ fontSize: 44 }}>ramen_dining</span>
            <blockquote className="max-w-3xl font-headline italic text-[clamp(1.3rem,2.8vw,2rem)] leading-snug text-ink-black">
              “Un buen tazón no se apura: se prepara con calma y se comparte con gusto.”
            </blockquote>
            <figcaption className="flex items-center gap-3 font-label text-label-sm tracking-[.3em] uppercase text-oro-viejo">
              Así cocinamos en Kintsugi
              <span lang="ja" className="font-brush text-lg tracking-normal normal-case text-primary">いただきます</span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* ============ 1c. NUESTRO EQUIPO: las manos que cocinan y atienden ============ */}
      <Equipo />

      <Marquee {...CINTAS.inicio} />


      {/* ============ 2. NUESTROS PLATILLOS: muro de carteles ============ */}
      <Platillos />

      {/* ============ 3. GALERÍA DEL LUGAR (carrusel fijo) ============ */}
      <Galeria fotos={GALERIA} />


      <Marquee {...CINTAS.menu} invertida />

      {/* ============ 5. MENÚ DIGITAL (promo con vista previa en vivo) ============ */}
      <section id="menu-digital" className="relative overflow-hidden bg-noren text-washi py-24 md:py-32 scroll-mt-16">
        <MarcaAgua kanji="品" clase="-left-6 -bottom-6 text-[34vmin] text-ink-black/[.10]" />
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-2 bg-linear-to-r from-[#9c7a16] via-gold-light to-kintsugi-gold" />
        <div className="relative mx-auto max-w-6xl px-5 grid lg:grid-cols-[1.1fr_1fr] gap-14 lg:gap-10 items-center">
          <div>
            <div data-r className="flex items-center gap-3">
              <span lang="ja" className="font-jp font-bold text-lg bg-ink-black text-gold-light px-2 py-1 rounded-sm leading-none border border-kintsugi-gold/60">お品書き</span>
              <span className="font-label uppercase tracking-[.25em] text-label-sm text-gold-light">Menú digital</span>
              <span aria-hidden="true" className="h-px w-16 bg-linear-to-r from-gold-light to-transparent" />
            </div>
            <h2 data-split className="mt-5 font-display text-[clamp(2.4rem,6.5vw,4.6rem)] leading-[.95] text-washi [text-shadow:0_4px_0_rgba(0,0,0,.25)]">
              Todo el menú en tu celular
            </h2>
            <p data-r className="mt-5 max-w-xl font-body font-semibold text-[1.08rem] md:text-[1.15rem] leading-relaxed text-washi">
              Ramen, sushi armado a tu gusto, entradas, bebidas y postres, con foto y precio al día. Escanea el código de tu mesa o ábrelo aquí, elige con calma y pide tu favorito al mesero.
            </p>

            <ul className="mt-8 grid sm:grid-cols-2 gap-3">
              {(
                [
                  ['ramen_dining', 'Fotos de cada platillo', '写真'],
                  ['restaurant', 'Arma tu sushi paso a paso', '寿司'],
                  ['local_offer', 'Promociones del momento', '特選'],
                  ['visibility', 'Precios siempre al día', '価格'],
                ] as const
              ).map(([icono, txt, jp]) => (
                <li key={txt} data-r className="flex items-center gap-3 rounded-sm bg-ink-black/25 border border-gold-light/30 px-4 py-3">
                  <span className="w-10 h-10 shrink-0 rounded-full bg-washi text-primary grid place-items-center">
                    <span className="material-symbols-outlined text-title-lg" aria-hidden="true">{icono}</span>
                  </span>
                  <span className="flex flex-col">
                    <span className="font-label text-label-lg font-bold text-washi">{txt}</span>
                    <span lang="ja" className="font-jp text-[11px] tracking-[.2em] text-gold-light">{jp}</span>
                  </span>
                </li>
              ))}
            </ul>

            <div data-r className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                href="/menu"
                data-magnetic
                data-cursor="Menú"
                className="group relative inline-flex items-center gap-2 px-7 py-4 rounded-full bg-washi text-primary border-2 border-kintsugi-gold font-label text-label-lg font-bold overflow-hidden shadow-[0_14px_30px_-10px_rgba(0,0,0,.6)]"
              >
                <span aria-hidden="true" className="absolute inset-y-0 -left-1/3 w-1/3 bg-linear-to-r from-transparent via-kintsugi-gold/40 to-transparent animate-sheen" />
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">restaurant_menu</span>
                Abrir el menú digital
                <span className="material-symbols-outlined text-title-md transition-transform group-hover:translate-x-1" aria-hidden="true">chevron_right</span>
              </Link>
              {/* QR del menú: en computadora se escanea con el celular. En el celular no tiene caso
                  (ya están en el teléfono), ahí basta el botón. */}
              <div className="hidden md:flex items-center gap-3">
                <span className="font-label text-label-lg text-washi/85">o escanéalo</span>
                <div className="p-1.5 rounded-xl bg-white border-2 border-kintsugi-gold shadow-[0_14px_30px_-10px_rgba(0,0,0,.6)] rotate-[-3deg]">
                  <Image src="/img/landing/qr-menu.svg" alt="Código QR del menú digital de Kintsugi" width={112} height={112} unoptimized className="block w-28 h-28" />
                </div>
              </div>
            </div>
          </div>

          {/* Vista previa en vivo */}
          <div data-r className="relative py-6">
            <div aria-hidden="true" className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(90vw,460px)] aspect-square rounded-full bg-ink-black/30" />
            <div aria-hidden="true" className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(96vw,520px)] aspect-square rounded-full border-2 border-dashed border-gold-light/40 animate-[spin_50s_linear_infinite]" />
            <div data-parallax="-8" className="relative">
              <VistaMenu />
            </div>
            <span aria-hidden="true" className="hidden sm:flex absolute left-0 lg:-left-6 bottom-16 items-center gap-2 px-3 py-2 rounded-sm bg-ink-black text-washi border border-kintsugi-gold/60 font-label text-label-md shadow-xl rotate-[-6deg]">
              <span className="material-symbols-outlined text-title-md text-gold-light" aria-hidden="true">thumb_up</span>
              Tócalo y pruébalo
            </span>
          </div>
        </div>
      </section>

      <Marquee {...CINTAS.tienda} />

      {/* ============ 5b. LA TIENDITA: mercancía del menú en anaqueles ============ */}
      {d.tienda && <Tiendita t={d.tienda} />}

      <Marquee {...CINTAS.celebra} invertida />

      {/* ============ 6. CELEBRA: dos tarjetas, las fotos de las fiestas repartidas arriba y abajo ============ */}
      <section id="celebra" className="relative overflow-hidden bg-ink-black text-washi py-24 md:py-32 scroll-mt-16">
        <div aria-hidden="true" className="absolute inset-0 bg-seigaiha opacity-25" />
        <div className="relative mx-auto max-w-6xl px-5">
          <header className="text-center flex flex-col items-center gap-2">
            <p data-r lang="ja" className="font-jp font-bold text-[clamp(1.6rem,4vw,2.4rem)] tracking-[.3em] text-gold-light">お祝い</p>
            <h2 data-split className="font-display text-[clamp(2.2rem,6vw,4.2rem)] leading-[.95] text-washi">Celebra con nosotros</h2>
          </header>

          <div className="mt-12 md:mt-14 flex flex-col gap-8 md:gap-10">
            <TarjetaFiesta
              fotos={EN_LOCAL}
              jp="お祝い"
              titulo="Festeja en Kintsugi"
              texto="Cumpleaños, reuniones o la comida con el equipo del trabajo: junta a tu gente alrededor de un ramen. Te apartamos las mesas para que nadie se quede sin lugar."
              detalle="Escríbenos por WhatsApp con la fecha y cuántos son."
              etiqueta="En el local"
              icono="restaurant"
              sello="祝"
              boton="Apartar por WhatsApp"
              enlace={d.reservar}
            />
            <TarjetaFiesta
              invertida
              fotos={A_DOMICILIO}
              jp="出張"
              titulo="Kintsugi a domicilio"
              texto="Llevamos la cocina a tu fiesta: barcos de sushi, ramen listo para servir y agua fresca para todos tus invitados."
              detalle="Cuéntanos la fecha, el lugar y cuántas personas son, y te mandamos tu cotización."
              etiqueta="A domicilio"
              icono="location_on"
              sello="宴"
              boton="Cotizar mi evento"
              enlace={d.domicilio}
            />
          </div>
        </div>
      </section>

      <Marquee {...CINTAS.visitanos} />

      {/* ============ 7. VISÍTANOS: mapa con el tazón encima ============ */}
      <section id="visitanos" className="relative overflow-hidden bg-ink-black text-washi pt-24 md:pt-32 pb-24 md:pb-32 scroll-mt-16">
        <div aria-hidden="true" className="absolute inset-0 bg-seigaiha opacity-20" />
        <MarcaAgua kanji="場所" clase="-left-6 bottom-0 text-[34vmin] text-washi/[.05]" />
        <div className="relative mx-auto max-w-6xl px-5">
          <Etiqueta kanji="場所" texto="Visítanos" />

          {/* Mapa en banda, el ramen asoma encima */}
          <div className="relative mt-8">
            <div data-wipe className="relative h-[300px] md:h-[400px] lg:h-[440px] lg:w-[80%] overflow-hidden rounded-sm border border-kintsugi-gold/50 bg-washi shadow-[0_30px_70px_-30px_rgba(0,0,0,.9)]">
              <iframe
                title="Mapa: Kintsugi Banderilla, Juárez 64"
                src={MAPA_EMBED}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 w-full h-full [filter:grayscale(.92)_contrast(1.08)] hover:[filter:none] transition-[filter] duration-700"
              />
            </div>
            <div aria-hidden="true" className="relative z-10 pointer-events-none w-[82%] ml-auto -mt-[22%] md:w-[58%] md:-mt-[24%] lg:absolute lg:right-[-3%] lg:bottom-[-16%] lg:w-[46%] lg:mt-0">
              <div data-parallax="-12">
                <div data-girar="10" className="relative">
                  {[0, 1, 2].map((i) => (
                    <span key={i} className="absolute top-[4%] w-[9%] h-[22%] rounded-full bg-white/35 blur-md animate-steam" style={{ left: `${38 + i * 9}%`, animationDelay: `${i * 1.1}s` }} />
                  ))}
                  <Image src={F('ramen-plato')} alt="" width={1000} height={755} sizes="(min-width:1024px) 520px, 82vw" className="relative w-full h-auto drop-shadow-[0_40px_40px_rgba(0,0,0,.75)]" />
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 lg:mt-14 grid lg:grid-cols-[1.35fr_1fr] gap-10 lg:gap-14 items-start">
            <div>
              <h2 data-split="palabras" className="font-headline uppercase tracking-[.08em] text-[clamp(2.2rem,6vw,4.4rem)] leading-[1] text-washi">
                Busca al panda
              </h2>
              <p data-r className="mt-3 flex items-center gap-3 font-label text-label-sm tracking-[.3em] uppercase text-kintsugi-gold">
                <span lang="ja" className="font-jp tracking-[.2em]">パンダを探して</span>
                <span aria-hidden="true" className="h-px w-16 bg-linear-to-r from-kintsugi-gold to-transparent" />
              </p>

              <dl data-r className="mt-8 grid grid-cols-[auto_1fr] border-t border-washi/15 font-body text-body-md">
                {(
                  [
                    { jp: '住所', es: 'Dirección', valor: <><span className="block">{d.direccion}</span><span className="text-body-sm text-washi/55">Banderilla, Veracruz</span></> },
                    { jp: '営業時間', es: 'Horario', valor: <>{d.horario.map((l) => <span key={l} className="block">{l}</span>)}</> },
                    d.whatsapp ? { jp: '予約', es: 'Reservas', valor: <a href={d.whatsapp} target="_blank" rel="noopener noreferrer" className="underline decoration-kintsugi-gold underline-offset-4 hover:text-gold-light">Escríbenos por WhatsApp</a> } : null,
                    { jp: 'SNS', es: 'Redes', valor: (
                      <span className="flex flex-wrap gap-x-4 gap-y-1">
                        {d.facebook && <a href={d.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-gold-light">Facebook</a>}
                        {d.instagram && <a href={d.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-gold-light">Instagram</a>}
                        {d.tiktok && <a href={d.tiktok} target="_blank" rel="noopener noreferrer" className="hover:text-gold-light">TikTok</a>}
                      </span>
                    ) },
                  ] as ({ jp: string; es: string; valor: ReactNode } | null)[]
                )
                  .filter((f) => f !== null)
                  .map(({ jp, es, valor }) => (
                    <div key={es} className="contents">
                      <dt className="py-3.5 pr-6 border-b border-washi/15 flex flex-col">
                        <span lang="ja" className="font-jp text-[11px] tracking-[.2em] text-kintsugi-gold">{jp}</span>
                        <span className="font-label text-label-sm uppercase tracking-[.15em] text-washi/60">{es}</span>
                      </dt>
                      <dd className="py-3.5 border-b border-washi/15">{valor}</dd>
                    </div>
                  ))}
              </dl>
            </div>

            <div className="flex flex-col gap-5 lg:pt-20">
              <div data-r className="relative h-44 rounded-sm overflow-hidden border border-kintsugi-gold/60">
                <Image src={F('fachada-cerca')} alt="Entrada de Kintsugi con faroles rojos y noren いらっしゃいませ" fill sizes="(max-width:1024px) 100vw, 420px" className="object-cover object-[50%_62%]" />
                <div className="absolute inset-0 bg-linear-to-t from-ink-black/80 to-transparent" />
                <span className="absolute bottom-3 left-3 flex items-center gap-2 font-label text-label-sm text-gold-light">
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">photo_camera</span>El panda en la fachada
                </span>
              </div>
              <div data-r className="flex flex-wrap gap-3">
                <Boton href={MAPA_LINK} externo cursor="Ir">
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">location_on</span>Cómo llegar
                </Boton>
                {d.whatsapp && (
                  <Boton href={d.whatsapp} externo variante="verde">
                    <LogoWhatsApp />WhatsApp
                  </Boton>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ 8. CIERRE ============ */}
      <section className="relative overflow-hidden bg-noren text-washi py-24 md:py-32 text-center">
        <div className="relative mx-auto max-w-3xl px-5 flex flex-col items-center gap-6">
          <span data-r lang="ja" className="font-brush text-[clamp(3rem,12vw,7rem)] leading-none text-washi [text-shadow:0_6px_0_rgba(0,0,0,.25)]">
            いただきます
          </span>
          <h2 data-split="palabras" className="font-display text-[clamp(2rem,5.5vw,3.6rem)] leading-tight">¿Se te antojó un ramen?</h2>
          <div data-r>
            <Link href="/menu" data-magnetic data-cursor="Menú" className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-ink-black text-washi border-2 border-kintsugi-gold font-label text-label-lg text-[16px]">
              <span className="material-symbols-outlined" aria-hidden="true">restaurant_menu</span>Ver el menú digital
            </Link>
          </div>
        </div>
      </section>

      {/* ============ PIE ============ */}
      <footer className="relative bg-ink-black text-washi pt-14 pb-[max(24px,env(safe-area-inset-bottom))] border-t border-kintsugi-gold/50">
        <div aria-hidden="true" className="absolute inset-0 bg-seigaiha opacity-30" />
        <div className="relative mx-auto max-w-6xl px-5 grid md:grid-cols-3 gap-10">
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <span lang="ja" className="px-1.5 py-0.5 rounded-sm bg-primary text-on-primary border border-kintsugi-gold/70 font-brush text-body-md leading-tight">金継ぎ</span>
              <span className="font-display text-headline-lg text-primary [paint-order:stroke_fill] [-webkit-text-stroke:3px_#F2EEE6]">KINTSUGI</span>
            </div>
            <p className="font-body text-body-md text-washi/70">{d.lema}</p>
          </div>
          <div className="flex flex-col gap-2 font-body text-body-md text-washi/80">
            <span className="font-label text-label-sm uppercase tracking-[.25em] text-kintsugi-gold">Horario</span>
            {d.horario.map((l) => (
              <span key={l}>{l}</span>
            ))}
            <span className="mt-2">{d.direccion}</span>
          </div>
          <div className="flex flex-col gap-3">
            <span className="font-label text-label-sm uppercase tracking-[.25em] text-kintsugi-gold">Síguenos</span>
            <div className="flex flex-wrap gap-2">
              {d.whatsapp && <a href={d.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" data-magnetic className="w-11 h-11 rounded-full bg-[#1DA851] text-white flex items-center justify-center"><LogoWhatsApp /></a>}
              {d.facebook && <a href={d.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" data-magnetic className="w-11 h-11 rounded-full bg-[#1877F2] text-white flex items-center justify-center"><LogoFacebook /></a>}
              {d.instagram && <a href={d.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" data-magnetic className="w-11 h-11 rounded-full bg-[linear-gradient(45deg,#FEDA75_0%,#FA7E1E_25%,#D62976_55%,#962FBF_80%,#4F5BD5_100%)] text-white flex items-center justify-center"><LogoInstagram /></a>}
              {d.tiktok && <a href={d.tiktok} target="_blank" rel="noopener noreferrer" aria-label="TikTok" data-magnetic className="w-11 h-11 rounded-full bg-washi flex items-center justify-center"><LogoTikTok /></a>}
            </div>
            <Link href="/menu" className="mt-2 font-label text-label-lg text-gold-light underline underline-offset-4">Ver el menú digital →</Link>
          </div>
        </div>
        <Grieta clase="relative mt-12 opacity-70" />
      </footer>
    </div>
  );
}
