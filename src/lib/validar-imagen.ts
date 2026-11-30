/*
 * Validación de archivos de imagen en el navegador (antes de subirlos). Sin React ni
 * dependencias, para poder probarla sola.
 */

/** Archivo original más pesado que se intenta abrir (fotos de cámara de 48 MP rondan 15–20 MB). */
export const MAX_ORIGINAL = 40 * 1024 * 1024;

/** Lo que muestra el selector de archivos: cualquier imagen, más extensiones que Windows no reconoce como imagen. */
export const ACEPTA_IMAGENES = 'image/*,.heic,.heif,.avif,.webp,.jfif,.bmp,.gif,.tif,.tiff,.jxl';

const EXT_IMAGEN = /\.(jpe?g|jfif|pjpeg|png|webp|avif|gif|bmp|tiff?|heic|heif|jxl|svg|ico)$/i;

/** Nombre amable del tipo de archivo, para el mensaje de error. */
export function tipoLegible(f: File) {
  const ext = f.name.split('.').pop()?.toLowerCase() ?? '';
  if (ext === 'pdf' || f.type === 'application/pdf') return 'un PDF';
  if (/^docx?$|^odt$/.test(ext) || f.type.includes('word')) return 'un documento de Word';
  if (/^xlsx?$|^csv$/.test(ext) || f.type.includes('sheet')) return 'una hoja de cálculo';
  if (/^pptx?$/.test(ext)) return 'una presentación';
  if (f.type.startsWith('video/')) return 'un video';
  if (f.type.startsWith('audio/')) return 'un audio';
  if (/^(zip|rar|7z)$/.test(ext)) return 'un archivo comprimido';
  if (f.type.startsWith('text/') || ext === 'txt') return 'un archivo de texto';
  return ext ? `un archivo .${ext}` : 'un archivo que no es imagen';
}

/**
 * Revisa los primeros bytes del archivo: así un PDF o documento renombrado a .jpg
 * también se detecta, aunque el nombre diga otra cosa.
 */
export async function firma(f: File) {
  const b = new Uint8Array(await f.slice(0, 16).arrayBuffer());
  const txt = String.fromCharCode(...b);
  if (txt.startsWith('%PDF')) return 'pdf';
  if (b[0] === 0x50 && b[1] === 0x4b) return 'zip'; // docx, xlsx, pptx, zip
  if (b[0] === 0xd0 && b[1] === 0xcf) return 'office'; // doc, xls viejos
  if (txt.slice(4, 8) === 'ftyp' && /heic|heix|hevc|heim|heis|mif1|msf1/.test(txt.slice(8, 12))) return 'heic';
  return 'otro';
}

/**
 * Rechaza lo que no es imagen (PDF, Word, Excel, videos…), archivos vacíos o enormes.
 * Devuelve la firma del archivo para afinar el mensaje si luego no se puede abrir (HEIC).
 */
export async function revisarArchivo(file: File) {
  const pareceImagen = file.type.startsWith('image/') || EXT_IMAGEN.test(file.name);
  const sig = await firma(file);
  if (!pareceImagen || sig === 'pdf' || sig === 'zip' || sig === 'office') {
    const que = sig === 'pdf' ? 'un PDF' : sig === 'zip' || sig === 'office' ? 'un documento' : tipoLegible(file);
    throw new Error(`Ese archivo es ${que}, no una imagen. Elige una foto (JPG, PNG, WebP, HEIC, GIF…).`);
  }
  if (file.size === 0) throw new Error('El archivo está vacío.');
  if (file.size > MAX_ORIGINAL) throw new Error('La foto pesa más de 40 MB. Elige una más ligera o tómale captura de pantalla.');
  return sig;
}
