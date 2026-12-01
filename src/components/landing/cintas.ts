/*
 * Palabras de las cintas (Marquee). Van en un archivo aparte, sin 'use client', para que
 * la landing (componente de servidor) pueda leerlas y pasarlas como props.
 */

/** Juegos de palabras para la cinta que abre cada sección. */
export const CINTAS = {
  inicio: {
    arriba: ['ラーメン', 'RAMEN', '寿司', 'SUSHI', '焼き鳥', 'YAKITORI', '取り分け', 'PARA COMPARTIR', '甘味', 'POSTRES'],
    abajo: ['いらっしゃいませ', 'BIENVENIDO', '金継ぎ', 'KINTSUGI', '日本料理', 'COCINA JAPONESA', 'いただきます', 'BUEN PROVECHO'],
  },
  menu: {
    arriba: ['お品書き', 'MENÚ DIGITAL', '写真', 'CON FOTOS', '寿司', 'ARMA TU SUSHI', '特選', 'PROMOCIONES', '価格', 'PRECIOS AL DÍA'],
    abajo: ['携帯で', 'EN TU CELULAR', 'QRコード', 'ESCANEA EL QR', 'ご注文', 'PÍDELO AL MESERO', 'いただきます', 'BUEN PROVECHO'],
  },
  tienda: {
    arriba: ['駄菓子屋', 'DULCERÍA KINTSUGI', 'ラムネ', 'RAMUNE', 'ポッキー', 'POCKY', 'グミ', 'GOMITAS', '日本酒', 'SAKE'],
    abajo: ['駄菓子', 'DULCES DE ASIA', 'お土産', 'PARA LLEVAR', '輸入品', 'DE IMPORTACIÓN', 'おやつ', 'PARA EL ANTOJO'],
  },
  celebra: {
    arriba: ['お祝い', 'CELEBRA', '誕生日', 'CUMPLEAÑOS', '宴会', 'REUNIONES', '乾杯', '¡SALUD!', '家族', 'FAMILIA'],
    abajo: ['出張', 'A DOMICILIO', 'おめでとう', 'FELICIDADES', '予約', 'APARTA TU MESA', 'みんなで', 'TODOS JUNTOS'],
  },
  visitanos: {
    arriba: ['場所', 'VISÍTANOS', 'バンデリージャ', 'BANDERILLA', '営業中', 'ABIERTO', 'パンダ', 'BUSCA AL PANDA', '待ってます', 'TE ESPERAMOS'],
    abajo: ['住所', 'JUÁREZ 64', '中心街', 'CENTRO', '地図', 'CÓMO LLEGAR', 'またね', 'HASTA PRONTO'],
  },
} as const;
