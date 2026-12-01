/**
 * Carga la pestaña "Mercancía" (dulces, bebidas y snacks que se venden en el local).
 * Uso: npm run db:seed:mercancia
 *
 * - Las fotos (src/db/mercancia/*.webp) se guardan en la tabla `imagenes` y se sirven en /media/…,
 *   igual que las que sube el dueño: así funcionan en cualquier entorno sin depender del deploy.
 * - Es seguro correrlo varias veces: lo que ya existe NO se toca (respeta lo que el dueño haya
 *   cambiado en el panel: precios, nombres, fotos, agotados…).
 * - Los precios son provisionales: el dueño los ajusta en Panel → Platillos.
 */
import { config } from 'dotenv';
config({ path: '.env.local' });

import { createHash } from 'node:crypto';
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { neon } from '@neondatabase/serverless';
import { and, eq, isNull, max } from 'drizzle-orm';
import { drizzle } from 'drizzle-orm/neon-http';
import * as s from './schema';

const db = drizzle(neon(process.env.DATABASE_URL!), { schema: s });

const SECCION = { id: 'mercancia', nombre: 'Dulcería Kintsugi', jp: '駄菓子屋', fondo: null, orden: 3 };

const categorias = [
  { id: 'm-gomitas', nombre: 'Gomitas', vertical: 'グミ', kanji: '飴', nota: 'Gomitas suaves de fruta y gomitas pelables, para llevar o para el postre.' },
  { id: 'm-galletas', nombre: 'Pocky y galletas', vertical: 'お菓子', kanji: '菓', nota: 'Bastones de galleta crujiente con cobertura y galletas de la fortuna.' },
  { id: 'm-noodles', nombre: 'Ramen instantáneo', vertical: 'ラーメン', kanji: '麺', nota: 'Noodles coreanos para preparar en casa. ¡Ojo con el picante!' },
  { id: 'm-salsas', nombre: 'Salsas picantes', vertical: '辛口ソース', kanji: '辛', nota: 'Salsas coreanas Buldak para acompañar tus platillos, con distintos niveles de picante.' },
  { id: 'm-sodas', nombre: 'Ramune, sodas y sake', vertical: 'ラムネ', kanji: '泡', nota: 'Bebidas gasificadas de Japón y Corea, y sake japonés.' },
  { id: 'm-frutales', nombre: 'Kokozo y leches', vertical: '果汁', kanji: '飲', nota: 'Bebidas con trocitos de coco y leches de fruta estilo Calpis.' },
];

type P = { id: string; cat: string; nombre: string; jp: string; precio: number; sub: string; descripcion: string; foto: boolean };
const p = (id: string, cat: string, nombre: string, jp: string, precio: number, sub: string, descripcion: string, foto = true): P =>
  ({ id, cat, nombre, jp, precio, sub, descripcion, foto });

const gomita = (sabor: string) => `Gomitas suaves de fruta sabor ${sabor}, con jugo de fruta y sin grasa. Bolsa de 70 g.`;
const pelable = (sabor: string) => `Gomitas sabor ${sabor} que se pelan como la fruta de verdad. Hechas con jugo de fruta. Bolsa de 65 g.`;
const buldak = (sabor: string) => `Pasta de noodles coreanos sabor ${sabor}. Se prepara en sartén en unos minutos.`;
const ramune = (sabor: string) => `Refresco japonés Ramune sabor ${sabor}, en su clásica botella con canica. 200 ml.`;
const kokozo = (sabor: string) => `Bebida sabor ${sabor} con trocitos de nata de coco. 320 ml.`;
const leche = (sabor: string) => `Bebida de leche estilo Calpis sabor ${sabor}, con trocitos de fruta. 520 g.`;
const pocky = (sabor: string, g: number) => `Bastones de galleta crujiente con cobertura sabor ${sabor}. Caja de ${g} g.`;

const productos: P[] = [
  p('m-gomita-fresa', 'm-gomitas', 'Gomitas suaves fresa', 'いちごグミ', 45, '70 g', gomita('fresa')),
  p('m-gomita-uva', 'm-gomitas', 'Gomitas suaves uva', 'ぶどうグミ', 45, '70 g', gomita('uva')),
  p('m-gomita-naranja', 'm-gomitas', 'Gomitas suaves naranja', 'オレンジグミ', 45, '70 g', gomita('naranja')),
  p('m-gomita-manzana', 'm-gomitas', 'Gomitas suaves manzana verde', 'りんごグミ', 45, '70 g', gomita('manzana verde')),
  p('m-gomita-lichi', 'm-gomitas', 'Gomitas suaves lichi', 'ライチグミ', 45, '70 g', gomita('lichi')),
  p('m-pelable-uva', 'm-gomitas', 'Gomitas pelables uva', 'むけるグミ', 55, '65 g', pelable('uva')),
  p('m-pelable-durazno', 'm-gomitas', 'Gomitas pelables durazno', 'むけるグミ', 55, '65 g', pelable('durazno')),
  p('m-pelable-maracuya', 'm-gomitas', 'Gomitas pelables maracuyá', 'むけるグミ', 55, '65 g', pelable('maracuyá') + ' Con semillas de chía.'),
  p('m-dragonball-beans-100', 'm-gomitas', 'Caramelos suaves Jelly Beans Dragon Ball Z 100gr', '仙豆', 65, '100 g', 'Caramelos suaves Jelly Beans Dragon Ball Z. Bolsa de 100 g.'),
  p('m-dragonball-beans-57', 'm-gomitas', 'Caramelos suaves Jelly Beans Dragon Ball Z 57gr', '仙豆', 45, '57 g', 'Caramelos suaves Jelly Beans Dragon Ball Z. Bolsa de 57 g.'),

  p('m-pocky-galleta-70', 'm-galletas', 'Bastones de galleta crujiente, cobertura sabor Galleta 70gr', 'ポッキー', 55, '70 g', pocky('galleta', 70)),
  p('m-pocky-platano', 'm-galletas', 'Pocky plátano', 'ポッキー', 55, '70 g', pocky('plátano', 70)),
  p('m-pocky-durazno', 'm-galletas', 'Pocky durazno', 'ポッキー', 50, '55 g', pocky('durazno', 55), false),
  p('m-pocky-chocolate-50', 'm-galletas', 'Pocky doble chocolate', 'ポッキー', 45, '50 g', pocky('doble chocolate', 50)),
  p('m-pocky-almendra', 'm-galletas', 'Pocky almendras', 'ポッキー', 60, '41 g', pocky('chocolate con almendras', 41)),
  p('m-pocky-matcha', 'm-galletas', 'Pocky matcha', '抹茶ポッキー', 55, '40 g', pocky('té verde matcha', 40)),
  p('m-pocky-galleta', 'm-galletas', 'Pocky cookies & cream', 'ポッキー', 50, '40 g', pocky('galletas con crema', 40)),
  p('m-pocky-fresa', 'm-galletas', 'Pocky fresa', 'いちごポッキー', 50, '40 g', pocky('fresa', 40)),
  p('m-pocky-chocolate', 'm-galletas', 'Pocky chocolate', 'ポッキー', 45, '40 g', pocky('chocolate', 40)),
  p('m-fortuna-vainilla', 'm-galletas', 'Galleta de la fortuna vainilla', 'おみくじ', 10, 'Pieza', 'Galleta crujiente sabor vainilla con un mensaje de la suerte adentro.'),
  p('m-fortuna-misterio', 'm-galletas', 'Galleta de la fortuna misteriosa', 'おみくじ', 12, 'Pieza', 'Galleta de la fortuna de sabor sorpresa, envuelta en plateado. ¿Qué te tocará?'),

  p('m-buldak-queso', 'm-noodles', 'Noodles coreanos queso', 'プルダック', 75, 'Queso picante', buldak('queso con picante')),
  p('m-buldak-doble', 'm-noodles', 'Noodles coreanos doble picante', 'プルダック', 75, 'Doble picante', buldak('pollo doble picante') + ' Solo para valientes.'),
  p('m-buldak-picante', 'm-noodles', 'Noodles coreanos picante', 'プルダック', 75, 'Picante original', buldak('pollo picante')),
  p('m-buldak-carbonara', 'm-noodles', 'Noodles coreanos carbonara', 'プルダック', 80, 'Carbonara picante', buldak('carbonara con un toque picante')),

  p('m-salsa-buldak-picante', 'm-salsas', 'Salsa Buldak Picante', 'ブルダック', 100, '200 g', 'Salsa coreana Buldak sabor original, picante. Botella de 200 g.'),
  p('m-salsa-buldak-doble-picante', 'm-salsas', 'Salsa Buldak doble Picante', 'ブルダック', 110, '200 g', 'Salsa coreana Buldak doble picante. Botella de 200 g.'),
  p('m-salsa-buldak-carbonara', 'm-salsas', 'Salsa Buldak Carbonara', 'ブルダック', 110, '200 g', 'Salsa coreana Buldak sabor carbonara. Botella de 200 g.'),

  p('m-ramune-moras', 'm-sodas', 'Ramune moras', 'ラムネ', 65, '200 ml', ramune('moras')),
  p('m-soda-uva-verde', 'm-sodas', 'Bebida gasificada sabor Uva verde', 'ソーダ', 55, '350 ml', 'Bebida gasificada sabor uva verde. Lata individual.'),
  p('m-ramune-uva', 'm-sodas', 'Bebida Gasificada Ramune sabor Uva', 'ラムネ', 65, '200 ml', ramune('uva')),
  p('m-ramune-pina', 'm-sodas', 'Bebida Gasificada Ramune sabor Piña', 'ラムネ', 65, '200 ml', ramune('piña')),
  p('m-ramune-melon', 'm-sodas', 'Ramune melón', 'ラムネ', 65, '200 ml', ramune('melón')),
  p('m-ramune-limon', 'm-sodas', 'Ramune limón', 'ラムネ', 65, '200 ml', ramune('limón (original)')),
  p('m-ramune-fresa', 'm-sodas', 'Ramune fresa', 'ラムネ', 65, '200 ml', ramune('fresa')),
  p('m-soda-sandia', 'm-sodas', 'Soda de sandía', 'スイカソーダ', 55, '350 ml', 'Bebida gasificada coreana sabor sandía. Lata de 350 ml.'),
  p('m-soda-calamansi', 'm-sodas', 'Soda de calamansi', 'カラマンシー', 55, '350 ml', 'Bebida gasificada coreana sabor calamansi, un cítrico parecido al limón. Lata de 350 ml.'),
  p('m-sake', 'm-sodas', 'Sake japonés', '日本酒', 150, '120 ml', 'Sake japonés junmai clásico en botellita individual. Venta solo a mayores de edad.'),

  p('m-kokozo-melon', 'm-frutales', 'Kokozo melón', 'ナタデココ', 45, '320 ml', kokozo('melón')),
  p('m-kokozo-pina', 'm-frutales', 'Kokozo piña', 'ナタデココ', 45, '320 ml', kokozo('piña')),
  p('m-kokozo-fresa', 'm-frutales', 'Bebida Kokozo sabor Fresa', 'ナタデココ', 45, '320 ml', kokozo('fresa')),
  p('m-kokozo-coco', 'm-frutales', 'Kokozo coco', 'ナタデココ', 45, '320 ml', kokozo('coco')),
  p('m-kokozo-lichi', 'm-frutales', 'Kokozo lichi', 'ナタデココ', 45, '320 ml', kokozo('lichi')),
  p('m-leche-mango', 'm-frutales', 'Leche de mango', 'マンゴー牛乳', 85, '520 g', leche('mango')),
  p('m-leche-fresa', 'm-frutales', 'Leche de fresa', 'いちご牛乳', 85, '520 g', leche('fresa')),
  p('m-leche-lichi', 'm-frutales', 'Leche de lichi', 'ライチ牛乳', 85, '520 g', leche('lichi')),
];

/** Id fijo por foto: correr el script dos veces no duplica imágenes. */
function uuidDe(id: string) {
  const h = createHash('sha1').update(`kintsugi-mercancia:${id}`).digest('hex');
  return `${h.slice(0, 8)}-${h.slice(8, 12)}-5${h.slice(13, 16)}-a${h.slice(17, 20)}-${h.slice(20, 32)}`;
}

async function main() {
  const dir = join(process.cwd(), 'src/db/mercancia');

  await db.insert(s.secciones).values(SECCION).onConflictDoNothing();

  const [{ m }] = await db.select({ m: max(s.categorias.orden) }).from(s.categorias);
  await db
    .insert(s.categorias)
    .values(
      categorias.map((c, i) => ({
        ...c,
        seccionId: SECCION.id,
        mostrarTitulo: true,
        estilo: 'tienda',
        subMayus: false,
        lado: i % 2 ? 'izq' : 'der',
        orden: (m ?? 0) + 1 + i,
      })),
    )
    .onConflictDoNothing();

  const fotos = productos.filter((x) => x.foto && existsSync(join(dir, `${x.id}.webp`)));
  for (const x of fotos) {
    const buf = readFileSync(join(dir, `${x.id}.webp`));
    await db
      .insert(s.imagenes)
      .values({ id: uuidDe(x.id), mime: 'image/webp', bytes: buf.length, data: buf.toString('base64') })
      .onConflictDoNothing();
  }

  const r = await db
    .insert(s.productos)
    .values(
      productos.map((x, i) => ({
        id: x.id,
        categoriaId: x.cat,
        nombre: x.nombre,
        jp: x.jp,
        precio: x.precio,
        sub: x.sub,
        descripcion: x.descripcion,
        img: fotos.includes(x) ? `/media/${uuidDe(x.id)}` : null,
        orden: i,
      })),
    )
    .onConflictDoNothing()
    .returning({ id: s.productos.id });

  // Si después se agrega la foto de un producto ya insertado, enlázala solo si aún no
  // tiene imagen (respeta cualquier foto que el dueño haya cambiado en el panel).
  for (const x of fotos) {
    await db
      .update(s.productos)
      .set({ img: `/media/${uuidDe(x.id)}` })
      .where(and(eq(s.productos.id, x.id), isNull(s.productos.img)));
  }

  console.log(`Mercancía: ${r.length} productos nuevos (de ${productos.length}), ${fotos.length} fotos, ${categorias.length} categorías.`);
  console.log('Recuerda: el menú en caché se refresca al guardar cualquier cosa en el panel (o en máximo 1 día).');
}

main().then(
  () => process.exit(0),
  (e) => {
    console.error(e);
    process.exit(1);
  },
);
