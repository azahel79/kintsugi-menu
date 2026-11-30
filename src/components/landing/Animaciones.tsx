'use client';

import { alListo, CON_MOVIMIENTO, gsap, MOVIL, ScrollTrigger, SplitText, useGSAP } from './gsap';

/**
 * Motor de animaciones de la landing. Las secciones solo marcan atributos:
 *  data-r                 aparece subiendo al entrar en pantalla (en grupo, escalonado)
 *  data-split             título que entra letra por letra   (data-split="palabras" por palabra)
 *  data-leer              párrafo cuyas palabras se iluminan con el scroll
 *  data-parallax="-20"    se desplaza (yPercent) mientras pasa por la pantalla
 *  data-wipe              foto que se revela como cortina de tinta (+ data-wipe-img adentro)
 *  data-draw              trazo SVG (grieta dorada) que se dibuja con el scroll
 *  data-count="12"        contador que sube hasta el número
 *  data-girar="30"        gira con el scroll
 *  data-kintsugi          foto partida en dos que se junta con oro (FotoKintsugi)
 *  data-caer              foto que cae sobre la mesa al hacer scroll
 *  data-desenrollar       panel que se desenrolla como tela ("izq" | "der")
 *  data-sello             etiqueta que se estampa como sello
 *  data-scramble          texto japonés que se revuelve antes de leerse
 *  data-hero-*            intro de la portada, después del telón
 */
/** Las animaciones de entrada se repiten: corren al entrar (bajando o subiendo) y se deshacen al salir. */
const REPETIR = { end: 'bottom 8%', toggleActions: 'play reverse play reverse' } as const;

export function Animaciones() {
  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add(CON_MOVIMIENTO, (ctx) => {
      const q = <T extends Element = HTMLElement>(s: string) => gsap.utils.toArray<T>(s);
      // En celular los filtros (blur, brightness) se repintan en cada cuadro: solo transform y opacidad.
      const movil = window.matchMedia(MOVIL).matches;

      /* ---------- Portada ---------- */
      const titulo = document.querySelector<HTMLElement>('[data-hero-titulo]');
      const letrasHero = titulo ? SplitText.create(titulo, { type: 'chars' }) : null;
      const textoHero = document.querySelector<HTMLElement>('[data-hero-texto]');
      const palabrasHero = textoHero ? SplitText.create(textoHero, { type: 'words' }) : null;
      // Referencias directas: la intro corre después (al abrirse el telón), fuera de este contexto.
      const items = q('[data-hero-item]');
      const fondo = q('[data-hero-bg]');
      gsap.set(items, { autoAlpha: 0, y: 30 });
      if (letrasHero) gsap.set(letrasHero.chars, { autoAlpha: 0, yPercent: -120, rotate: (i) => (i % 2 ? 14 : -14) });
      if (palabrasHero) gsap.set(palabrasHero.words, movil ? { autoAlpha: 0, y: 14 } : { autoAlpha: 0, y: 14, filter: 'blur(6px)' });
      gsap.set(fondo, movil ? { scale: 1.15, autoAlpha: 0 } : { scale: 1.3, filter: 'brightness(.3) saturate(.6)' });
      // Sello colgante, kanji gigantes y el plato del panda.
      const sello = q('[data-hero-tab]');
      const kanji = q('[data-hero-kanji]');
      const plato = q('[data-hero-plato]');
      gsap.set(sello, { yPercent: -105 });
      gsap.set(kanji, { clipPath: 'inset(0% 0% 100% 0%)', y: -24, autoAlpha: 0 });
      gsap.set(plato, { scale: 0.55, rotate: -40, autoAlpha: 0 });

      // ctx.add: la intro queda registrada en el contexto (se limpia al salir de la página).
      const intro = () => ctx.add(() => {
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
        tl.to(fondo, movil ? { scale: 1, autoAlpha: 1, duration: 1.4, ease: 'power2.out' } : { scale: 1, filter: 'brightness(1) saturate(1)', duration: 2.2, ease: 'power2.out' }, 0);
        tl.to(plato, { scale: 1, rotate: 0, autoAlpha: 1, duration: 1.5, ease: 'back.out(1.5)' }, 0.1);
        tl.to(sello, { yPercent: 0, duration: 1.1, ease: 'back.out(1.8)' }, 0.35);
        // cada kanji se "pinta" de arriba abajo, como trazo de pincel
        tl.to(kanji, { clipPath: 'inset(0% 0% 0% 0%)', y: 0, autoAlpha: 1, duration: 0.9, ease: 'power2.inOut', stagger: 0.16 }, 0.45);
        if (letrasHero) tl.to(letrasHero.chars, { autoAlpha: 1, yPercent: 0, rotate: 0, duration: 0.9, ease: 'back.out(2)', stagger: 0.06 }, 0.2);
        tl.to(items, { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.12 }, 0.55);
        if (palabrasHero) tl.to(palabrasHero.words, movil ? { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.03 } : { autoAlpha: 1, y: 0, filter: 'blur(0px)', duration: 0.6, stagger: 0.035 }, 0.9);
      });
      const quitar = alListo(intro);

      // La portada se aleja al bajar: la foto baja más lento y el texto se desvanece.
      gsap.to('[data-hero-bg]', { yPercent: 18, ease: 'none', scrollTrigger: { trigger: '#inicio', start: 'top top', end: 'bottom top', scrub: true } });
      gsap.to('[data-hero-contenido]', { yPercent: -25, autoAlpha: 0, ease: 'none', scrollTrigger: { trigger: '#inicio', start: '30% top', end: 'bottom top', scrub: true } });
      // El plato gira y se acerca mientras bajas.
      gsap.to('.plato-giro', { rotate: 35, scale: 1.12, ease: 'none', scrollTrigger: { trigger: '#inicio', start: 'top top', end: 'bottom top', scrub: true } });

      /* ---------- Aparecer en grupo (se repite al bajar y al subir) ---------- */
      gsap.set('[data-r]', { autoAlpha: 0, y: 40 });
      const mostrar = (els: Element[]) => gsap.to(els, { autoAlpha: 1, y: 0, duration: 0.9, ease: 'power3.out', stagger: 0.12, overwrite: 'auto' });
      ScrollTrigger.batch('[data-r]', {
        start: 'top 88%',
        end: 'bottom 8%',
        onEnter: mostrar,
        onEnterBack: mostrar,
        // al salir se esconden hacia el lado por donde se fueron, listos para volver a entrar
        onLeave: (els) => gsap.to(els, { autoAlpha: 0, y: -40, duration: 0.4, overwrite: 'auto' }),
        onLeaveBack: (els) => gsap.to(els, { autoAlpha: 0, y: 40, duration: 0.4, overwrite: 'auto' }),
      });

      /* ---------- Títulos letra por letra ---------- */
      q('[data-split]').forEach((el) => {
        const porPalabra = el.dataset.split === 'palabras';
        SplitText.create(el, {
          type: porPalabra ? 'words' : 'words,chars',
          mask: porPalabra ? 'words' : undefined,
          autoSplit: true,
          onSplit: (s) =>
            gsap.from(porPalabra ? s.words : s.chars, {
              yPercent: porPalabra ? 110 : 80,
              rotate: porPalabra ? 0 : 10,
              autoAlpha: 0,
              duration: 0.8,
              ease: 'back.out(1.7)',
              stagger: porPalabra ? 0.06 : 0.028,
              scrollTrigger: { trigger: el, start: 'top 86%', ...REPETIR },
            }),
        });
      });

      /* ---------- Lectura: palabras que se iluminan ---------- */
      q('[data-leer]').forEach((el) => {
        SplitText.create(el, {
          type: 'words',
          autoSplit: true,
          onSplit: (s) =>
            gsap.fromTo(
              s.words,
              { opacity: 0.12 },
              { opacity: 1, ease: 'none', stagger: 0.08, scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 50%', scrub: true } },
            ),
        });
      });

      /* ---------- Parallax ---------- */
      q('[data-parallax]').forEach((el) => {
        gsap.to(el, {
          yPercent: Number(el.dataset.parallax) || -15,
          ease: 'none',
          scrollTrigger: { trigger: el.parentElement ?? el, start: 'top bottom', end: 'bottom top', scrub: true },
        });
      });

      /* ---------- Giro con el scroll ---------- */
      q('[data-girar]').forEach((el) => {
        gsap.to(el, {
          rotate: Number(el.dataset.girar) || 45,
          ease: 'none',
          scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
        });
      });

      /* ---------- Cortina de tinta en fotos ---------- */
      q('[data-wipe]').forEach((el, i) => {
        const desde = ['inset(100% 0% 0% 0%)', 'inset(0% 100% 0% 0%)', 'inset(0% 0% 0% 100%)'][i % 3];
        const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 88%', ...REPETIR } });
        tl.fromTo(el, { clipPath: desde }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.3, ease: 'power4.inOut' });
        const img = el.querySelector('[data-wipe-img]');
        if (img) tl.fromTo(img, { scale: 1.4 }, { scale: 1, duration: 1.8, ease: 'power3.out' }, 0);
      });

      /* ---------- Grietas doradas que se dibujan ---------- */
      q<SVGPathElement>('[data-draw]').forEach((p) => {
        gsap.fromTo(
          p,
          { drawSVG: '0%' },
          { drawSVG: '100%', ease: 'none', scrollTrigger: { trigger: p.closest('svg') ?? p, start: 'top 85%', end: 'bottom 35%', scrub: 1 } },
        );
      });

      /* ---------- Kintsugi: la foto partida en dos se junta y la grieta se llena de oro ---------- */
      q('[data-kintsugi]').forEach((el, i) => {
        const [izq, der] = el.querySelectorAll('[data-pieza]');
        const oro = el.querySelectorAll('[data-grieta-oro]');
        const chispas = el.querySelectorAll('[data-chispa]');
        const s = i % 2 ? -1 : 1;
        // El disparador es el panel rojo (sin transformaciones): así el orden es desenrollar → caer → juntar → oro.
        const panel = el.closest<HTMLElement>('[data-desenrollar]') ?? el;
        const tl = gsap.timeline({ scrollTrigger: { trigger: panel, start: 'top 72%', end: 'top 12%', scrub: 1 } });
        tl.fromTo(izq, { xPercent: -10 * s, yPercent: -4, rotate: -8 * s }, { xPercent: 0, yPercent: 0, rotate: 0, ease: 'pincel', duration: 1 }, 0)
          .fromTo(der, { xPercent: 10 * s, yPercent: 5, rotate: 7 * s }, { xPercent: 0, yPercent: 0, rotate: 0, ease: 'pincel', duration: 1 }, 0)
          // el oro corre desde el centro de la grieta hacia las orillas
          .fromTo(oro, { drawSVG: '50% 50%' }, { drawSVG: '0% 100%', ease: 'power1.inOut', duration: 0.7, stagger: 0.15 }, 0.75)
          // chispas doradas al quedar reparada
          .fromTo(
            chispas,
            { x: 0, y: 0, scale: 0, opacity: 1 },
            { x: () => gsap.utils.random(-60, 60), y: () => gsap.utils.random(-50, 50), scale: () => gsap.utils.random(0.6, 1.6), opacity: 0, ease: 'power2.out', duration: 0.6, stagger: 0.03 },
            1.2,
          );
      });

      /* ---------- Fotos que caen sobre la mesa ---------- */
      q('[data-caer]').forEach((el, i) => {
        gsap.fromTo(
          el,
          { y: -140, rotate: i % 2 ? 16 : -14, autoAlpha: 0 },
          { y: 0, rotate: 0, autoAlpha: 1, ease: 'pincel', scrollTrigger: { trigger: el.closest('[data-desenrollar]') ?? el, start: 'top 85%', end: 'top 45%', scrub: 1 } },
        );
      });

      /* ---------- Panel que se desenrolla como tela ---------- */
      q('[data-desenrollar]').forEach((el) => {
        const desde = el.dataset.desenrollar === 'der' ? 'inset(0% 0% 0% 100%)' : 'inset(0% 100% 0% 0%)';
        gsap.fromTo(el, { clipPath: desde }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'power2.inOut', scrollTrigger: { trigger: el, start: 'top 90%', end: 'top 45%', scrub: 1 } });
      });

      /* ---------- Sello que se estampa ---------- */
      q('[data-sello]').forEach((el) => {
        gsap.from(el, { scale: 2.4, rotate: -18, autoAlpha: 0, duration: 0.55, ease: 'back.out(2.2)', scrollTrigger: { trigger: el, start: 'top 95%', ...REPETIR } });
      });

      /* ---------- Japonés que se "revuelve" antes de leerse ---------- */
      q('[data-scramble]').forEach((el) => {
        const texto = el.textContent ?? '';
        gsap.to(el, { duration: 1.4, scrambleText: { text: texto, chars: '祝宴誕生日会祭寿福金継', speed: 0.5 }, scrollTrigger: { trigger: el, start: 'top 90%', end: 'bottom 5%', toggleActions: 'restart none restart none' } });
      });

      /* ---------- Contadores ---------- */
      q('[data-count]').forEach((el) => {
        const fin = Number(el.dataset.count) || 0;
        const o = { v: 0 };
        el.textContent = '0';
        gsap.to(o, {
          v: fin,
          duration: 1.8,
          ease: 'power2.out',
          onUpdate: () => (el.textContent = String(Math.round(o.v))),
          scrollTrigger: { trigger: el, start: 'top 90%', end: 'bottom 5%', toggleActions: 'restart none restart none' },
        });
      });

      /* ---------- Barra de progreso dorada ---------- */
      gsap.fromTo('#ld-progreso', { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } });

      return () => quitar();
    });

    // Recalcular posiciones: las secciones fijas (galería) se montan después que este motor,
    // y las fotos/fuentes al cargar cambian alturas. Sin esto, lo de abajo arrancaría ya terminado.
    // Cada recálculo mide toda la página (caro en celular): los avisos que llegan juntos se agrupan en uno.
    let pronto = 0;
    const refrescar = () => {
      window.clearTimeout(pronto);
      pronto = window.setTimeout(() => {
        ScrollTrigger.sort();
        ScrollTrigger.refresh();
      }, 150);
    };
    refrescar();
    window.addEventListener('load', refrescar);
    document.fonts?.ready.then(refrescar);
    return () => {
      window.clearTimeout(pronto);
      window.removeEventListener('load', refrescar);
      mm.revert();
    };
  });
  return null;
}
