import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';

/**
 * "Nuestros platillos": muro de carteles estilo póster (crema, bermellón, olas seigaiha,
 * círculos y letras grandes). Cada cartel usa una de 8 plantillas, en el mismo ritmo
 * que la referencia. Los textos escalan con el ancho del cartel (unidades cqw).
 */

type Plantilla = 'crema' | 'rojo' | 'olas' | 'foto' | 'circulo' | 'gigante' | 'letra' | 'iconos';
type Platillo = {
  id: string;
  nombre: string;
  jp: string;
  frase: string;
  plantilla: Plantilla;
  iconos?: [string, string][];
  /** Encuadre de la foto (object-position) cuando el platillo no está al centro. */
  pos?: string;
};

const PLATILLOS: Platillo[] = [
  { id: 'gyozas', nombre: 'Gyozas', jp: '餃子', frase: 'Doradas por fuera, jugosas por dentro', plantilla: 'crema' },
  { id: 'ramen', nombre: 'Ramen de la casa', jp: 'ラーメン', frase: 'Buen ramen, buen humor', plantilla: 'rojo' },
  { id: 'yakisoba-wok', nombre: 'Yakisoba', jp: '焼きそば', frase: 'Fideos al wok. Sabor intenso.', plantilla: 'olas' },
  { id: 'donburi-kintsugi', nombre: 'Donburi Kintsugi', jp: '金継ぎ丼', frase: 'Hecho con pasión. Servido con cariño.', plantilla: 'foto' },
  { id: 'donburi', nombre: 'Donburi', jp: '丼', frase: 'Arroz · Verduras · Sabor', plantilla: 'circulo' },
  { id: 'uramaki', nombre: 'Sushi uramaki', jp: '裏巻き', frase: 'Arroz por fuera, sabor por dentro', plantilla: 'gigante' },
  { id: 'takoyaki', nombre: 'Takoyaki', jp: 'たこ焼き', frase: '¡Crujientes por fuera, suaves por dentro!', plantilla: 'letra' },
  {
    id: 'taiyaki',
    nombre: 'Taiyaki',
    jp: 'たい焼き',
    frase: 'Más que un postre: un pescadito de la suerte.',
    plantilla: 'iconos',
    iconos: [
      ['bakery_dining', 'Dulce'],
      ['skillet', 'Recién hecho'],
      ['thumb_up', 'Irresistible'],
    ],
  },
  { id: 'onigiri', nombre: 'Onigiri', jp: 'おにぎり', frase: 'Pequeñas, simples y felices', plantilla: 'crema' },
  { id: 'mochi', nombre: 'Mochi helado', jp: '餅アイス', frase: 'Frío, suave y dulce', plantilla: 'rojo' },
  { id: 'baozi', nombre: 'Baozi japonés', jp: '肉まん', frase: 'Esponjosos. De colores. Rellenos.', plantilla: 'olas' },
  { id: 'te', nombre: 'Té caliente', jp: 'お茶', frase: 'Alma tibia. Corazón feliz.', plantilla: 'foto' },
];

const CREMA = 'bg-[#F3E8D6]';
const img = (id: string) => `/img/landing/platillos/${id}.webp`;
const SIZES = '(min-width:1024px) 340px, 48vw';

/** Sellito redondo con 金 (la "marca" que llevan los carteles de la referencia). */
function Marca({ claro = false, clase = '' }: { claro?: boolean; clase?: string }) {
  return (
    <span
      lang="ja"
      aria-hidden="true"
      className={`inline-grid place-items-center w-[11cqw] h-[11cqw] rounded-full font-brush text-[6cqw] leading-none ${claro ? 'bg-washi text-primary' : 'bg-primary text-washi'} ${clase}`}
    >
      金
    </span>
  );
}

function FotoRedonda({ p, clase }: { p: Platillo; clase: string }) {
  return (
    <span className={`absolute rounded-full overflow-hidden shadow-[0_3cqw_6cqw_-2cqw_rgba(0,0,0,.55)] ${clase}`}>
      <Image src={img(p.id)} alt={p.nombre} fill sizes={SIZES} style={p.pos ? { objectPosition: p.pos } : undefined} className="object-cover transition-transform duration-700 group-hover:scale-110" />
    </span>
  );
}

function Frases({ texto, clase }: { texto: string; clase: string }) {
  // "Hecho con pasión. Servido con cariño." → una frase por renglón
  const partes = texto.split(/(?<=\.)\s+/);
  return (
    <p className={clase}>
      {partes.map((t) => (
        <span key={t} className="block">
          {t}
        </span>
      ))}
    </p>
  );
}

function Cartel({ p }: { p: Platillo }) {
  let contenido: ReactNode;

  switch (p.plantilla) {
    // 1 · Crema con el nombre gigante en rojo y la foto al centro
    case 'crema':
      contenido = (
        <div className={`absolute inset-0 ${CREMA} flex flex-col items-center px-[7cqw] pt-[7cqw] pb-[6cqw]`}>
          <h3 className="font-headline font-bold uppercase text-primary text-center text-[13cqw] leading-[.88] tracking-tight text-balance">{p.nombre}</h3>
          <span className="relative mt-[5cqw] w-[66%] flex-1 rounded-[3cqw] overflow-hidden rotate-[-3deg] shadow-[0_3cqw_6cqw_-2cqw_rgba(0,0,0,.5)]">
            <Image src={img(p.id)} alt={p.nombre} fill sizes={SIZES} style={p.pos ? { objectPosition: p.pos } : undefined} className="object-cover transition-transform duration-700 group-hover:scale-110" />
          </span>
          <p className="mt-[5cqw] font-label font-bold text-[4.2cqw] text-ink-black/80 text-center">{p.frase}</p>
          <span aria-hidden="true" className="absolute left-[6cqw] top-[40%] text-primary text-[6cqw]">✦</span>
          <span aria-hidden="true" className="absolute right-[7cqw] top-[60%] text-primary text-[4cqw]">✦</span>
          <span lang="ja" className="absolute right-[4cqw] top-[34%] font-jp font-bold text-[4cqw] text-primary [writing-mode:vertical-rl]">{p.jp}</span>
        </div>
      );
      break;

    // 2 · Fondo bermellón, frase arriba y la foto redonda al centro
    case 'rojo':
      contenido = (
        <div className="absolute inset-0 bg-primary text-washi flex flex-col items-center pt-[6cqw]">
          <Marca claro />
          <p className="mt-[3cqw] px-[8cqw] font-label font-extrabold uppercase text-center text-[7.5cqw] leading-[1.02] tracking-tight text-balance">{p.frase}</p>
          <FotoRedonda p={p} clase="left-1/2 -translate-x-1/2 top-[37%] w-[64%] aspect-square border-[1.6cqw] border-washi/90" />
          <span className="absolute bottom-[3cqw] left-[5cqw] font-label font-bold uppercase text-[3.6cqw] tracking-[.15em]">{p.nombre}</span>
          <span lang="ja" className="absolute bottom-[3cqw] right-[5cqw] font-jp font-bold text-[3.6cqw] text-gold-light">{p.jp}</span>
        </div>
      );
      break;

    // 3 · Olas arriba, frase grande en negro y la foto saliendo por la esquina
    case 'olas':
      contenido = (
        <div className={`absolute inset-0 ${CREMA}`}>
          <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[20%] bg-olas" />
          <Frases texto={p.frase} clase="absolute left-[7cqw] top-[27%] w-[62%] font-label font-extrabold uppercase text-ink-black text-[8.2cqw] leading-[1.02] tracking-tight" />
          <span aria-hidden="true" className="absolute left-[7cqw] top-[56%] w-[26%] h-[1.3cqw] rounded-full bg-primary" />
          <FotoRedonda p={p} clase="-right-[14%] -bottom-[12%] w-[78%] aspect-square border-[1.6cqw] border-washi" />
          <span className="absolute left-[7cqw] bottom-[6cqw] max-w-[40%] flex flex-col">
            <span lang="ja" className="font-jp font-bold text-[4cqw] text-primary">{p.jp}</span>
            <span className="font-headline font-bold uppercase text-[5cqw] text-ink-black leading-tight">{p.nombre}</span>
          </span>
        </div>
      );
      break;

    // 4 · La foto completa, oscurecida, con letras blancas grandes
    case 'foto':
      contenido = (
        <div className="absolute inset-0 bg-ink-black">
          <Image src={img(p.id)} alt={p.nombre} fill sizes={SIZES} style={p.pos ? { objectPosition: p.pos } : undefined} className="object-cover transition-transform duration-700 group-hover:scale-110" />
          <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-ink-black/90 via-ink-black/30 to-ink-black/40" />
          <span className="absolute left-[6cqw] top-[6cqw] flex items-center gap-[2.5cqw]">
            <Marca />
            <span className="font-label font-bold uppercase text-[3.6cqw] tracking-[.18em] text-washi">{p.nombre}</span>
          </span>
          <Frases
            texto={p.frase}
            clase="absolute left-[6cqw] right-[6cqw] bottom-[7cqw] font-label font-extrabold uppercase text-washi text-[9.5cqw] leading-[.98] tracking-tight [text-shadow:0_.6cqw_2cqw_rgba(0,0,0,.6)]"
          />
          <span lang="ja" className="absolute right-[5cqw] top-[6cqw] font-jp font-bold text-[4.2cqw] text-gold-light [writing-mode:vertical-rl]">{p.jp}</span>
        </div>
      );
      break;

    // 5 · Gran círculo rojo con la foto encima y textos verticales a los lados
    case 'circulo':
      contenido = (
        <div className={`absolute inset-0 ${CREMA}`}>
          <span aria-hidden="true" className="absolute left-1/2 top-[44%] -translate-x-1/2 -translate-y-1/2 w-[80%] aspect-square rounded-full bg-primary" />
          <FotoRedonda p={p} clase="left-1/2 top-[44%] -translate-x-1/2 -translate-y-1/2 w-[60%] aspect-square border-[1.4cqw] border-washi" />
          <span className="absolute left-[3.5cqw] top-1/2 -translate-y-1/2 rotate-180 font-label font-bold uppercase text-[3.2cqw] tracking-[.3em] text-ink-black/70 [writing-mode:vertical-rl]">
            {p.frase}
          </span>
          <span lang="ja" className="absolute right-[3.5cqw] top-1/2 -translate-y-1/2 font-jp font-bold text-[4cqw] tracking-[.3em] text-primary [writing-mode:vertical-rl]">{p.jp}</span>
          <h3 className="absolute inset-x-0 bottom-[6cqw] text-center font-headline font-bold uppercase text-[10cqw] leading-none text-primary">{p.nombre}</h3>
        </div>
      );
      break;

    // 6 · El nombre gigante llena el cartel y la foto va como sello redondo
    case 'gigante': {
      const palabras = p.nombre.split(' ');
      contenido = (
        <div className={`absolute inset-0 ${CREMA}`}>
          <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[16%] bg-olas" />
          <h3 className="absolute inset-x-[5cqw] top-[5cqw] font-headline font-bold uppercase text-primary leading-[.84] tracking-tight">
            {palabras.map((w, i) => (
              <span key={w} className={`block ${i % 2 ? 'text-right' : ''}`} style={{ fontSize: `${Math.min(19, 112 / w.length)}cqw` }}>
                {w}
              </span>
            ))}
          </h3>
          <FotoRedonda p={p} clase="left-1/2 top-[54%] -translate-x-1/2 -translate-y-1/2 w-[48%] aspect-square border-[1.6cqw] border-washi ring-[1cqw] ring-primary" />
          <p className="absolute inset-x-0 bottom-[19%] text-center font-label font-bold text-[3.8cqw] text-ink-black/80">
            {p.frase} <span lang="ja" className="font-jp text-primary">· {p.jp}</span>
          </p>
        </div>
      );
      break;
    }

    // 7 · Círculo rojo, foto y frase con letra a mano
    case 'letra':
      contenido = (
        <div className={`absolute inset-0 ${CREMA}`}>
          <span aria-hidden="true" className="absolute -left-[18%] -bottom-[16%] w-[78%] aspect-square rounded-full bg-primary" />
          <FotoRedonda p={p} clase="left-[6cqw] top-[6cqw] w-[66%] aspect-square border-[1.6cqw] border-washi" />
          <p className="absolute right-[5cqw] bottom-[22%] w-[52%] text-right font-display text-[7.4cqw] leading-[1.05] text-ink-black -rotate-[4deg]">{p.frase}</p>
          <span className="absolute right-[5cqw] bottom-[6cqw] flex flex-col items-end">
            <span lang="ja" className="font-jp font-bold text-[4cqw] text-primary">{p.jp}</span>
            <span className="font-headline font-bold uppercase text-[6cqw] leading-none text-ink-black">{p.nombre}</span>
          </span>
          <span aria-hidden="true" className="absolute right-[10cqw] top-[10cqw] text-primary text-[7cqw]">✦</span>
        </div>
      );
      break;

    // 8 · Nombre, foto, tres íconos y una frase; olas abajo
    case 'iconos':
      contenido = (
        <div className={`absolute inset-0 ${CREMA} flex flex-col items-center pt-[5cqw]`}>
          <span className="flex items-center gap-[2cqw]">
            <Marca />
            <span className="font-headline font-bold uppercase text-[7cqw] text-primary leading-none">{p.nombre}</span>
          </span>
          <span className="relative mt-[4cqw] w-[84%] h-[42%] rounded-[3cqw] overflow-hidden shadow-[0_3cqw_6cqw_-2cqw_rgba(0,0,0,.45)]">
            <Image src={img(p.id)} alt={p.nombre} fill sizes={SIZES} style={p.pos ? { objectPosition: p.pos } : undefined} className="object-cover transition-transform duration-700 group-hover:scale-110" />
          </span>
          <ul className="mt-[4cqw] w-[84%] grid grid-cols-3 border-y border-ink-black/20 py-[2.5cqw]">
            {(p.iconos ?? []).map(([icono, txt], i) => (
              <li key={txt} className={`flex flex-col items-center gap-[1cqw] ${i ? 'border-l border-ink-black/20' : ''}`}>
                <span className="material-symbols-outlined text-[6cqw] text-primary leading-none" aria-hidden="true">{icono}</span>
                <span className="font-label font-bold uppercase text-[2.8cqw] tracking-wider text-ink-black/80">{txt}</span>
              </li>
            ))}
          </ul>
          <p className="mt-[3cqw] px-[8cqw] text-center font-label font-semibold text-[3.8cqw] leading-snug text-ink-black/85">{p.frase}</p>
          <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[11%] bg-olas" />
        </div>
      );
      break;
  }

  return (
    <li data-r>
      <Link
        href="/menu"
        data-cursor="Menú"
        aria-label={`${p.nombre} (${p.jp}): ${p.frase}. Ver en el menú`}
        className="@container group relative block aspect-[4/5] overflow-hidden rounded-[3px] shadow-[0_24px_40px_-20px_rgba(0,0,0,.9)] transition-transform duration-300 hover:-translate-y-1.5"
      >
        {contenido}
      </Link>
    </li>
  );
}

export function Platillos() {
  return (
    <section
      id="platillos"
      className="relative overflow-hidden text-washi py-24 md:py-32 scroll-mt-16 bg-[#2a1a11] bg-[repeating-linear-gradient(90deg,rgba(0,0,0,.18)_0px,rgba(0,0,0,0)_3px,rgba(255,255,255,.025)_7px,rgba(0,0,0,.12)_11px,rgba(0,0,0,0)_19px)]"
    >
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(0,0,0,.55)_100%)]" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-5">
        <header className="flex flex-col items-center text-center gap-3">
          <div data-r className="flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-12 bg-linear-to-l from-kintsugi-gold to-transparent" />
            <span lang="ja" className="font-jp font-bold text-lg bg-primary text-washi px-2 py-1 rounded-sm leading-none border border-kintsugi-gold/60">料理</span>
            <span className="font-label uppercase tracking-[.25em] text-label-sm text-gold-light">Nuestros platillos</span>
            <span aria-hidden="true" className="h-px w-12 bg-linear-to-r from-kintsugi-gold to-transparent" />
          </div>
          <h2 data-split className="font-display text-[clamp(2.3rem,6.5vw,4.4rem)] leading-[.95] text-washi">Hecho en casa, servido con cariño</h2>
          <p data-r className="max-w-2xl font-body font-semibold text-[1.05rem] md:text-[1.12rem] leading-relaxed text-washi/85">
            Del ramen de la casa al mochi helado: así se ve lo que sale de nuestra cocina.
          </p>
        </header>

        <ul className="mt-14 md:mt-16 grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5 lg:gap-6">
          {PLATILLOS.map((p) => (
            <Cartel key={p.id} p={p} />
          ))}
        </ul>

        <div data-r className="mt-12 flex justify-center">
          <Link
            href="/menu"
            data-magnetic
            data-cursor="Menú"
            className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-primary text-on-primary border-2 border-kintsugi-gold font-label text-label-lg font-bold shadow-[0_0_24px_-6px_rgba(200,55,45,.9)]"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">restaurant_menu</span>
            Ver el menú completo
            <span className="material-symbols-outlined text-title-md transition-transform group-hover:translate-x-1" aria-hidden="true">chevron_right</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
