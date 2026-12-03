import Image from 'next/image';

const E = (n: string) => `/img/landing/equipo/${n}.webp`;

/** El CEO va primero, destacado y centrado. */
const DIRECCION = {
  foto: E('yair'),
  nombre: 'Yair R. Ramos',
  puesto: 'CEO Kintsugi',
  sello: '代表', // "representante / director"
  alt: 'Yair R. Ramos con filipina azul marino y los brazos cruzados frente al anaquel de la Dulcería Kintsugi',
};

/** Quién es quién. Fijo en el código (como la galería de platillos). */
const PERSONAS = [
  {
    foto: E('david'),
    nombre: 'David A. Martínez',
    puesto: 'Hoster de Kintsugi, mesero y sous chef en capacitación.',
    sello: '案内', // "el que te guía/recibe"
    alt: 'David A. Martínez con filipina azul marino frente a la cortina de maneki-neko',
  },
  {
    foto: E('alexis'),
    nombre: 'Alexis I. Ramos',
    puesto: 'Cocinero principal, responsable del control de calidad y emplatado final de los alimentos.',
    sello: '板前', // "cocinero detrás de la barra"
    alt: 'Alexis I. Ramos con los brazos cruzados frente a la gran ola de Kanagawa',
  },
] as const;

const JUNTOS = [
  { foto: E('equipo-negro'), alt: 'David y Alexis con filipinas negras en el comedor de Kintsugi', pie: 'Listos para el servicio', giro: '-rotate-3' },
  { foto: E('equipo-barra'), alt: 'David y Alexis en la cocina con bandanas ninja, cubrebocas y guantes, posando divertidos', pie: 'Manos a la obra', giro: 'rotate-1' },
  { foto: E('equipo-azul'), alt: 'David y Alexis con filipinas azules frente a la barra', pie: 'De la barra a tu mesa', giro: 'rotate-2' },
] as const;

/** Los tres juntos: dos fotos grandes lado a lado. */
const GRUPO = [
  {
    foto: E('equipo-completo'),
    alt: 'Alexis, Yair y David sonriendo en la entrada de Kintsugi, junto a la cortina de bienvenida con maneki-neko',
    pie: 'Alexis · Yair · David',
    sello: '一同', // "todos juntos"
    posicion: 'object-top',
  },
  {
    foto: E('equipo-selfie'),
    alt: 'Selfie de Yair con Alexis y David en la entrada de Kintsugi, los tres sonriendo con el pulgar arriba',
    pie: 'Selfie en la entrada',
    sello: '笑顔', // "sonrisas"
    posicion: 'object-center',
  },
] as const;

/**
 * "Nuestro equipo": el CEO destacado, los dos retratos de cocina, la foto de los tres y tres fotos de David y Alexis como
 * polaroids. Va después de "De nuestras manos a tu mesa": esas manos tienen nombre.
 */
export function Equipo() {
  return (
    <section id="equipo" className="relative overflow-hidden bg-ink-black text-washi py-20 md:py-28 scroll-mt-16">
      <div aria-hidden="true" className="absolute inset-0 bg-seigaiha opacity-[.12]" />
      <span aria-hidden="true" lang="ja" data-parallax="-35" className="pointer-events-none select-none absolute -left-6 top-16 font-jp font-bold leading-none text-[28vmin] text-washi/[.04]">
        職人
      </span>

      <div className="relative mx-auto max-w-5xl px-5">
        <header className="text-center flex flex-col items-center gap-3">
          <p data-r className="flex items-center gap-4">
            <span aria-hidden="true" className="h-px w-10 sm:w-16 bg-linear-to-l from-kintsugi-gold to-transparent" />
            <span lang="ja" className="font-jp font-bold text-[clamp(1.05rem,2.4vw,1.4rem)] tracking-[.35em] text-gold-light">職人</span>
            <span className="font-label text-label-sm tracking-[.3em] uppercase text-kintsugi-gold">Nuestro equipo</span>
            <span aria-hidden="true" className="h-px w-10 sm:w-16 bg-linear-to-r from-kintsugi-gold to-transparent" />
          </p>
          <h2 data-split className="font-display text-[clamp(2.1rem,5.6vw,3.9rem)] leading-[.95] text-washi">
            Las manos detrás de cada plato
          </h2>
          <p data-r className="max-w-xl font-body text-[1.02rem] md:text-[1.1rem] leading-relaxed text-washi/80">
            Ellos cocinan, emplatan y te reciben en Kintsugi. Cuando vengas, salúdalos.
          </p>
        </header>

        {/* CEO: retrato centrado, un poco más grande */}
        <figure className="mt-14 md:mt-16 mx-auto max-w-[24rem] sm:max-w-[26rem] flex flex-col items-center text-center">
          <div className="relative w-full">
            <span aria-hidden="true" className="absolute inset-0 rounded-sm border-2 border-kintsugi-gold translate-x-3 translate-y-3" />
            <div data-wipe className="group relative aspect-[3/4] overflow-hidden rounded-sm shadow-[0_30px_60px_-28px_rgba(0,0,0,.9)]">
              <div data-wipe-img className="absolute inset-0">
                <Image
                  src={DIRECCION.foto}
                  alt={DIRECCION.alt}
                  fill
                  sizes="(min-width:640px) 416px, 384px"
                  quality={85}
                  className="object-cover object-top transition-transform duration-[1.2s] ease-[cubic-bezier(.2,0,0,1)] group-hover:scale-[1.04]"
                />
              </div>
              <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-ink-black/60 to-transparent" />
            </div>
            <span
              aria-hidden="true"
              lang="ja"
              className="absolute -bottom-8 left-1/2 -translate-x-1/2 z-10 w-20 h-20 rounded-full bg-primary border-2 border-kintsugi-gold ring-4 ring-ink-black grid place-items-center font-jp font-bold text-[21px] tracking-[.05em] text-washi shadow-[0_10px_20px_-6px_rgba(0,0,0,.7)] rotate-[-5deg]"
            >
              {DIRECCION.sello}
            </span>
          </div>
          <figcaption className="mt-14 flex flex-col items-center gap-2">
            <h3 data-r className="font-display text-[clamp(1.9rem,3.8vw,2.7rem)] leading-none text-washi">{DIRECCION.nombre}</h3>
            <span data-r aria-hidden="true" className="h-0.5 w-20 bg-linear-to-r from-transparent via-kintsugi-gold to-transparent" />
            <p data-r className="font-label text-label-lg tracking-[.3em] uppercase text-gold-light">{DIRECCION.puesto}</p>
          </figcaption>
        </figure>

        {/* Retratos */}
        <div className="mt-20 md:mt-24 mx-auto max-w-[24rem] sm:max-w-3xl grid sm:grid-cols-2 gap-16 sm:gap-8 lg:gap-14">
          {PERSONAS.map((p, i) => (
            <figure key={p.nombre} className={`relative flex flex-col ${i ? 'sm:mt-16' : ''}`}>
              <div className="relative">
                {/* marco dorado desfasado */}
                <span aria-hidden="true" className={`absolute inset-0 rounded-sm border-2 border-kintsugi-gold ${i ? '-translate-x-3 translate-y-3' : 'translate-x-3 translate-y-3'}`} />
                <div data-wipe className="group relative aspect-[3/4] overflow-hidden rounded-sm shadow-[0_30px_60px_-28px_rgba(0,0,0,.9)]">
                  <div data-wipe-img className="absolute inset-0">
                    <Image
                      src={p.foto}
                      alt={p.alt}
                      fill
                      sizes="(min-width:640px) 360px, 384px"
                      quality={85}
                      className="object-cover object-top transition-transform duration-[1.2s] ease-[cubic-bezier(.2,0,0,1)] group-hover:scale-[1.04]"
                    />
                  </div>
                  <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-ink-black/60 to-transparent" />
                </div>
                {/* sello con el puesto en japonés */}
                <span
                  aria-hidden="true"
                  lang="ja"
                  className={`absolute -bottom-7 ${i ? 'left-5' : 'right-5'} z-10 w-[4.5rem] h-[4.5rem] rounded-full bg-primary border-2 border-kintsugi-gold ring-4 ring-ink-black grid place-items-center font-jp font-bold text-[19px] tracking-[.05em] text-washi shadow-[0_10px_20px_-6px_rgba(0,0,0,.7)] ${i ? 'rotate-[7deg]' : 'rotate-[-7deg]'}`}
                >
                  {p.sello}
                </span>
              </div>
              <figcaption className={`mt-12 flex flex-col gap-2 ${i ? 'sm:items-end sm:text-right' : ''}`}>
                <h3 data-r className="font-display text-[clamp(1.7rem,3.4vw,2.4rem)] leading-none text-washi">{p.nombre}</h3>
                <span data-r aria-hidden="true" className="h-0.5 w-16 bg-linear-to-r from-kintsugi-gold to-transparent" />
                <p data-r className="max-w-sm font-body text-[1rem] md:text-[1.05rem] leading-relaxed text-washi/80">{p.puesto}</p>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Los tres juntos: dos fotos lado a lado (en celular, una debajo de otra) */}
        <div className="mt-24 md:mt-28 grid md:grid-cols-2 items-start gap-14 md:gap-10 lg:gap-14">
          {GRUPO.map((g, i) => (
            <figure key={g.foto} className={`relative ${i ? 'md:mt-12' : ''}`}>
              <span aria-hidden="true" className={`absolute inset-0 rounded-sm border-2 border-kintsugi-gold ${i ? '-translate-x-3 translate-y-3' : 'translate-x-3 translate-y-3'}`} />
              <div data-wipe className="group relative aspect-[4/3] overflow-hidden rounded-sm shadow-[0_30px_60px_-28px_rgba(0,0,0,.9)]">
                <div data-wipe-img className="absolute inset-0">
                  <Image
                    src={g.foto}
                    alt={g.alt}
                    fill
                    sizes="(min-width:1024px) 480px, (min-width:768px) 45vw, 92vw"
                    quality={85}
                    className={`object-cover ${g.posicion} transition-transform duration-[1.2s] ease-[cubic-bezier(.2,0,0,1)] group-hover:scale-[1.03]`}
                  />
                </div>
                <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-ink-black/70 to-transparent" />
                <span className={`absolute bottom-4 ${i ? 'right-5' : 'left-5'} font-label text-[11px] sm:text-label-sm tracking-[.3em] uppercase text-washi/90`}>{g.pie}</span>
              </div>
              <span
                aria-hidden="true"
                lang="ja"
                className={`absolute -top-6 ${i ? '-left-3 sm:-left-5 rotate-[-8deg]' : '-right-3 sm:-right-5 rotate-[8deg]'} z-10 w-[4.5rem] h-[4.5rem] rounded-full bg-primary border-2 border-kintsugi-gold ring-4 ring-ink-black grid place-items-center font-jp font-bold text-[19px] text-washi shadow-[0_10px_20px_-6px_rgba(0,0,0,.7)]`}
              >
                {g.sello}
              </span>
            </figure>
          ))}
        </div>

        {/* Los dos juntos, como fotos pegadas en la pared */}
        <div className="mt-20 md:mt-24 flex flex-col items-center gap-8">
          {/* 3 fotos: en celular van 2 arriba y 1 centrada abajo; desde tablet, las 3 en fila */}
          <div className="w-full flex flex-wrap items-center justify-center gap-x-4 gap-y-8 sm:gap-6 lg:gap-8">
            {JUNTOS.map((f) => (
              // data-r va afuera: la animación de entrada usa transform y borraría el giro de la foto.
              <div key={f.foto} data-r className="w-[calc(50%_-_0.5rem)] sm:w-auto">
                <figure className={`w-full sm:w-[25vw] max-w-[260px] bg-washi p-2 sm:p-3 pb-9 sm:pb-12 rounded-[2px] shadow-[0_24px_50px_-20px_rgba(0,0,0,.9)] ${f.giro} transition-[rotate,scale] duration-500 hover:rotate-0 hover:scale-[1.03]`}>
                  <div className="relative aspect-[3/4] overflow-hidden">
                    <Image src={f.foto} alt={f.alt} fill sizes="(min-width:640px) 260px, 45vw" quality={85} className="object-cover object-top" />
                  </div>
                  <figcaption className="mt-2 sm:mt-3 text-center font-label text-[11px] sm:text-label-sm tracking-[.12em] uppercase text-ink-black/70">{f.pie}</figcaption>
                </figure>
              </div>
            ))}
          </div>
          <p data-r className="flex items-center gap-3 font-label text-label-sm tracking-[.3em] uppercase text-kintsugi-gold">
            Yair, Alexis y David
            <span lang="ja" className="font-jp tracking-normal normal-case text-washi">いらっしゃいませ</span>
          </p>
        </div>
      </div>
    </section>
  );
}
