import Image from 'next/image';
import Link from 'next/link';
import { GrietaDorada, Hanko, ListaCascada, Makimono, PrecioSello, TextoVertical, TintaSeca, TituloPincel } from '@/components/anim/Kintsugi';
import { LetrasCaen, PalabrasTinta } from '@/components/anim/Letras';
import { FlotarVertical } from '@/components/anim/Scroll';
import { dinero, type Menu, type MenuProducto } from '@/lib/menu';
import type { Categoria } from '@/db/schema';

const chip = 'px-gutter-xs py-0.5 rounded-sm font-label text-label-sm';

function Agotado({ p }: { p: MenuProducto }) {
  return p.disponible ? null : <span className={`${chip} bg-smoke-gray text-washi`}>Agotado hoy</span>;
}

/** Precios en oro viejo; la Especialidad en bermellón; agotados en gris tachado. */
function Precio({ p, grande = false }: { p: MenuProducto; grande?: boolean }) {
  const color = !p.disponible ? 'text-smoke-gray line-through' : p.etiquetas.includes('Especialidad') ? 'text-primary' : 'text-oro-viejo';
  return (
    <PrecioSello className={`font-price ${grande ? 'text-price-lg' : 'text-price-md'} tabular-nums ${color}`}>
      {dinero(p.precio)}
    </PrecioSello>
  );
}

function JpChico({ jp }: { jp: string }) {
  return jp ? <TintaSeca className="font-jp text-[13px] font-bold text-ink-black/85 shrink-0 whitespace-nowrap">{jp}</TintaSeca> : null;
}

function Foto({ p, clase }: { p: MenuProducto; clase: string }) {
  if (!p.img) return null;
  return <Image src={p.img} alt={p.nombre} width={128} height={128} className={`object-cover border border-kintsugi-gold ${clase}`} />;
}

/** Una fila de platillo según el estilo de su categoría (como en el diseño de Stitch). */
function Fila({ p, cat, ultima }: { p: MenuProducto; cat: Categoria; ultima: boolean }) {
  const linea = ultima ? 'pt-gutter-xs' : 'py-gutter-xs border-b border-ink-black/15';
  const base = `group flex justify-between gap-gutter-sm ${linea} ${p.disponible ? '' : 'opacity-70'} active:bg-ink-black/5 rounded-sm transition-colors`;
  const especial = p.etiquetas.includes('Especialidad');
  const nombre = (
    <h3 className={`font-headline text-title-md uppercase ${especial && p.disponible ? 'texto-brillo' : 'text-ink-black'}`}>{p.nombre}</h3>
  );
  const sub = p.sub ? <span className={`font-body text-body-sm text-smoke-gray ${cat.subMayus ? 'uppercase' : ''}`}>{p.sub}</span> : null;
  const href = `/platillo/${p.id}`;

  if (cat.estilo === 'ramen' && p.etiquetas.includes('Especialidad')) {
    return (
      <Link href={href} prefetch={false} className={`${base} items-start`}>
        <div className="flex flex-col gap-gutter-xs min-w-0">
          <div className="flex items-baseline gap-gutter-xs flex-wrap">
            <JpChico jp={p.jp} />
            {nombre}
            <Hanko className={`${chip} bg-primary text-on-primary`}>Especialidad</Hanko>
            <Agotado p={p} />
          </div>
          {p.sub && <p className="font-body text-body-sm text-ink-black text-pretty">{p.sub}</p>}
        </div>
        <div className="flex flex-col items-end gap-gutter-xs shrink-0">
          <Precio p={p} grande />
          <Foto p={p} clase="w-16 h-16 rounded-full border-2 shadow-md" />
        </div>
      </Link>
    );
  }

  if (cat.estilo === 'ramen') {
    return (
      <Link href={href} prefetch={false} className={`${base} items-center`}>
        {p.sub ? (
          <div className="flex flex-col min-w-0">
            <div className="flex items-baseline gap-gutter-xs"><JpChico jp={p.jp} />{nombre}</div>
            {sub}
          </div>
        ) : (
          <div className="flex items-baseline gap-gutter-xs min-w-0"><JpChico jp={p.jp} />{nombre}</div>
        )}
        <div className="flex items-center gap-gutter-sm shrink-0">
          <Agotado p={p} />
          <Precio p={p} />
          <Foto p={p} clase="w-14 h-14 rounded-full shadow-sm" />
        </div>
      </Link>
    );
  }

  if (cat.estilo === 'sushi') {
    return (
      <Link href={href} prefetch={false} className={`${base} items-center`}>
        <div className="flex flex-col min-w-0">
          <h3 className="font-headline text-title-md text-ink-black uppercase">
            {p.nombre} {p.jp && <TintaSeca className="inline-block font-jp text-[13px] font-bold text-ink-black/85 whitespace-nowrap">{p.jp}</TintaSeca>}
          </h3>
          {sub}
        </div>
        <div className="flex items-center gap-gutter-sm shrink-0">
          <Agotado p={p} />
          <Precio p={p} />
          <Foto p={p} clase="w-16 h-14 rounded-md shadow-sm" />
        </div>
      </Link>
    );
  }

  return (
    <Link href={href} prefetch={false} className={`${base} items-center`}>
      <div className="flex flex-col min-w-0">
        {nombre}
        {p.sub && <p className={`font-body text-body-sm text-smoke-gray ${cat.subMayus ? 'uppercase' : ''}`}>{p.sub}</p>}
      </div>
      <div className="flex items-center gap-gutter-xs shrink-0">
        <Agotado p={p} />
        <Foto p={p} clase="w-10 h-10 rounded-full" />
        <Precio p={p} />
      </div>
    </Link>
  );
}

/**
 * Mercancía (estilo 'tienda'): cuadrícula de productos empaquetados con foto,
 * como el anaquel de un konbini, con la etiqueta de precio colgando.
 */
function Anaquel({ items, cat }: { items: MenuProducto[]; cat: Categoria }) {
  return (
    <ListaCascada className="grid grid-cols-2 gap-gutter-sm">
      {items.map((p) => (
        <Link
          key={p.id}
          href={`/platillo/${p.id}`}
          prefetch={false}
          className={`group relative flex flex-col h-full rounded-md bg-washi border border-ink-black/25 shadow-[0_4px_10px_-6px_rgba(20,20,20,.5)] overflow-hidden active:scale-[.98] transition-transform ${p.disponible ? '' : 'opacity-70'}`}
        >
          <div className="relative aspect-[3/4] bg-tinta overflow-hidden border-b-2 border-kintsugi-gold">
            {p.img ? (
              <Image src={p.img} alt={p.nombre} fill sizes="(max-width: 448px) 46vw, 200px" className="object-cover transition-transform duration-500 group-hover:scale-105" />
            ) : (
              <div className="absolute inset-0 bg-sumi flex items-center justify-center">
                <span className="w-16 h-16 rounded-full bg-washi/90 border-2 border-kintsugi-gold flex items-center justify-center text-primary font-brush text-[36px]" aria-hidden="true">
                  {cat.kanji}
                </span>
              </div>
            )}
            {/* Etiqueta de precio colgando del anaquel */}
            <span className="absolute top-0 right-2 flex flex-col items-center">
              <span className="w-px h-2 bg-kintsugi-gold" aria-hidden="true" />
              <PrecioSello
                className={`px-1.5 py-0.5 rounded-sm border border-kintsugi-gold font-price text-[15px] leading-tight tabular-nums shadow-md ${p.disponible ? 'bg-primary text-on-primary' : 'bg-smoke-gray text-washi line-through'}`}
              >
                {dinero(p.precio)}
              </PrecioSello>
            </span>
            {!p.disponible && (
              <span className="absolute inset-x-0 bottom-0 py-0.5 bg-ink-black/80 text-center font-label text-label-sm text-washi">Agotado hoy</span>
            )}
          </div>
          <div className="flex flex-col gap-0.5 p-gutter-xs flex-1">
            {p.jp && <span lang="ja" className="font-jp text-[11px] font-bold text-primary leading-none truncate">{p.jp}</span>}
            <h3 className="font-headline text-body-md leading-tight uppercase text-ink-black text-balance">{p.nombre}</h3>
            {p.sub && <span className="mt-auto font-body text-body-sm text-smoke-gray">{p.sub}</span>}
          </div>
        </Link>
      ))}
    </ListaCascada>
  );
}

/**
 * Texto vertical decorativo. El tamaño depende de cuántos caracteres tiene y de qué
 * tan alta es la tarjeta (cuántos platillos), para que nunca se salga de ella.
 */
function Vertical({ cat, filas }: { cat: Categoria; filas: number }) {
  if (!cat.vertical) return null;
  const len = Array.from(cat.vertical).length;
  // Alto aproximado disponible: ~56 px por platillo.
  const alto = filas * 56;
  const porLetra = alto / len;
  const size = porLetra >= 34 && len <= 5 ? 'text-headline-lg' : porLetra >= 27 ? 'text-headline-md' : porLetra >= 22 ? 'text-title-md' : 'text-body-md';
  const lado = cat.lado === 'izq' ? 'pr-gutter-xs border-r' : 'pl-gutter-xs border-l';
  return (
    <div className={`flex flex-col items-center justify-center shrink-0 overflow-hidden ${lado} border-ink-black/20`}>
      <FlotarVertical rango={filas <= 3 ? 6 : 28}>
        <TextoVertical texto={cat.vertical} className={`${size} text-ink-black font-bold`} />
      </FlotarVertical>
    </div>
  );
}

/** "Arma tu sushi": título y los tres pasos (va arriba de los rollos). */
function PasosSushi({ sushi }: { sushi: Menu['sushi'] }) {
  return (
    <div className="border-b border-ink-black/25 pb-gutter-md flex flex-col gap-gutter-md">
      <div className="flex items-center justify-center gap-gutter-sm">
        <span className="font-brush text-headline-md text-primary" aria-hidden="true">寿司</span>
        <LetrasCaen as="h3" texto="Arma tu sushi" className="font-headline text-title-md text-ink-black uppercase" />
      </div>
      <ol className="grid grid-cols-3 gap-gutter-xs text-center">
        {[
          ['一', 'Elige tu rollo'],
          ['二', `Elige ${sushi.incluidos} ingredientes`],
          ['三', 'Agrega extras'],
        ].map(([k, t]) => (
          <li key={k} className="flex flex-col items-center gap-1 rounded-md bg-washi/80 border border-kintsugi-gold/50 p-gutter-xs">
            <span className="w-7 h-7 rounded-sm bg-primary text-on-primary flex items-center justify-center font-brush text-body-md" aria-hidden="true">{k}</span>
            <span className="font-label text-label-sm leading-tight">{t}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** Ingredientes disponibles y precio de extras (va debajo de los rollos). */
function IngredientesSushi({ sushi }: { sushi: Menu['sushi'] }) {
  const mitad = Math.ceil(sushi.ingredientes.length / 2);
  return (
    <div className="border-t border-ink-black/25 pt-gutter-md flex flex-col gap-gutter-sm">
      <h4 className="text-center font-headline text-title-md text-ink-black uppercase">Elige {sushi.incluidos} ingredientes</h4>
      <ul
        className="grid grid-cols-2 grid-flow-col gap-x-gutter-md gap-y-gutter-xs px-gutter-sm font-body text-body-sm text-ink-black uppercase"
        style={{ gridTemplateRows: `repeat(${mitad}, auto)` }}
        aria-label="Ingredientes disponibles"
      >
        {sushi.ingredientes.map((i) => (
          <li key={i.id} className="flex items-center gap-1">
            <span className="material-symbols-outlined text-body-md text-primary" aria-hidden="true">{i.icono}</span>
            {i.nombre}
          </li>
        ))}
      </ul>
      <div className="text-center border-t border-ink-black/15 pt-gutter-xs">
        <p className="font-label text-label-sm text-ink-black uppercase">
          Ingrediente extra — Verduras: {dinero(sushi.extraVerdura)} c/u · Proteínas: {dinero(sushi.extraProteina)} c/u
        </p>
      </div>
    </div>
  );
}

export function CategoriaCard({ cat, menu, indice }: { cat: Categoria; menu: Menu; indice: number }) {
  const items = menu.productos.filter((p) => p.categoriaId === cat.id);
  if (!items.length) return null;

  const lista = (
    <ListaCascada className="flex-1 min-w-0 flex flex-col gap-gutter-sm">
      {items.map((p, i) => (
        <Fila key={p.id} p={p} cat={cat} ultima={i === items.length - 1} />
      ))}
    </ListaCascada>
  );

  return (
    <Makimono
      id={cat.id}
      className="relative z-10 rounded-xl border-2 border-ink-black/70 bg-washi/75 backdrop-blur-[3px] p-gutter-md flex flex-col gap-gutter-md shadow-[0_6px_24px_-12px_rgba(20,20,20,.45)]"
    >
      {cat.mostrarTitulo ? (
        <div className="flex flex-col items-center text-center gap-gutter-xs">
          <TituloPincel className="font-display text-headline-lg text-primary tracking-wider uppercase">{cat.nombre}</TituloPincel>
          {cat.nota && <PalabrasTinta texto={cat.nota} className="font-body text-body-sm text-ink-black text-pretty" />}
          <GrietaDorada variante={indice} className="mt-gutter-xs" delay={0.3} />
        </div>
      ) : (
        <h2 className="sr-only">{cat.nombre}</h2>
      )}
      {/* Sushi: 1) Arma tu sushi  2) los rollos  3) los ingredientes */}
      {cat.armable && <PasosSushi sushi={menu.sushi} />}
      {cat.estilo === 'tienda' ? (
        <Anaquel items={items} cat={cat} />
      ) : (
        <div className="flex items-stretch gap-gutter-sm">
          {cat.lado === 'izq' ? <><Vertical cat={cat} filas={items.length} />{lista}</> : <>{lista}<Vertical cat={cat} filas={items.length} /></>}
        </div>
      )}
      {cat.armable && <IngredientesSushi sushi={menu.sushi} />}
    </Makimono>
  );
}
