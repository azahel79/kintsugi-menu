import type { Metadata } from 'next';
import { Landing } from '@/components/landing/Landing';
import type { DatosTienda } from '@/components/landing/Tiendita';
import { dinero, enlaceSeguro, getMenu, waLink, type Menu } from '@/lib/menu';
import { lineasHorario } from '@/lib/texto';

export const metadata: Metadata = {
  title: { absolute: 'Kintsugi Banderilla · Cocina Japonesa' },
};

/** Página principal (landing). El menú digital vive en /menu. */
export default async function Inicio() {
  const menu = await getMenu();
  const n = menu.negocio;

  return (
    <Landing
      d={{
        lema: n.lema,
        horario: lineasHorario(n.horario),
        direccion: n.direccion,
        whatsapp: n.whatsapp ? waLink(n.whatsapp) : null,
        facebook: enlaceSeguro(n.facebook),
        instagram: enlaceSeguro(n.instagram),
        tiktok: enlaceSeguro(n.tiktok),
        mascota: n.mascota ?? '/img/panda.jpg',
        reservar: n.whatsapp ? waLink(n.whatsapp, '¡Hola Kintsugi! Quiero apartar lugar para una celebración 🎉') : null,
        domicilio: n.whatsapp ? waLink(n.whatsapp, '¡Hola Kintsugi! Quiero cotizar un evento a domicilio 🍣🍜') : null,
        tienda: datosTienda(menu),
      }}
    />
  );
}

/**
 * Toda la mercancía (la pestaña con categorías estilo "tienda"). Primero va uno de cada
 * categoría (con foto) para que lo que se ve de entrada sea variado; luego el resto,
 * agrupado por categoría, que aparece al desplegar "Ver toda la mercancía".
 */
function datosTienda(menu: Menu): DatosTienda | null {
  const cats = menu.categorias.filter((c) => c.estilo === 'tienda');
  const seccion = cats[0]?.seccionId;
  if (!seccion) return null;
  const deLaTienda = cats.filter((c) => c.seccionId === seccion);
  const porCat = deLaTienda.map((c) => menu.productos.filter((p) => p.categoriaId === c.id));
  const todos = porCat.flat();
  if (!todos.length) return null;

  const primeros = porCat.map((l) => l.find((p) => p.img && p.disponible)).filter((p) => !!p).slice(0, 4);
  const orden = [...primeros, ...todos.filter((p) => !primeros.includes(p))];

  return {
    href: `/menu/${seccion}`,
    productos: orden.map((p) => {
      const c = deLaTienda.find((x) => x.id === p.categoriaId);
      return {
        id: p.id,
        nombre: p.nombre,
        sub: p.sub,
        categoria: c?.nombre ?? '',
        kanji: c?.kanji ?? '品',
        precio: dinero(p.precio),
        img: p.img,
        disponible: p.disponible,
      };
    }),
  };
}
