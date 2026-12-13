/**
 * lenis-gsap-sync.tsx
 * Leak-free Lenis + GSAP ScrollTrigger sync for React / Next.js.
 *
 * Kanonik yondashuv:
 *   - Lenis o'zining RAF loopini ishlatmaydi (`autoRaf: false`)
 *   - Lenis `gsap.ticker` orqali yuritiladi -> GSAP bilan bitta vaqt manbai
 *   - `gsap.ticker.lagSmoothing(0)` -> tab almashganda sakrash bo'lmaydi
 *   - `lenis.on('scroll', ScrollTrigger.update)` -> trigger'lar aniq holatda
 *   - cleanup: ticker.remove + off + destroy -> HMR/route change'da oqim yo'q
 *
 * O'rnatish:  npm i gsap lenis
 * Ishlatish:  const lenis = useLenisScroll({ lerp: 0.1 });
 *             lenis.current?.scrollTo('#section-2');
 */

'use client';

import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export type LenisOptions = ConstructorParameters<typeof Lenis>[0];

export function useLenisScroll(options?: LenisOptions) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const lenis = new Lenis({
      // GSAP ticker raf beradi; Lenis o'zi raf ochmasin.
      autoRaf: false,
      lerp: 0.1,
      smoothWheel: true,
      syncTouch: false, // touch'da native scroll saqlanadi (mobil uchun xavfsizroq)
      ...options,
    });
    lenisRef.current = lenis;

    // 1) Lenis scroll -> ScrollTrigger holatini yangilash
    const onScroll = () => ScrollTrigger.update();
    lenis.on('scroll', onScroll);

    // 2) GSAP ticker Lenis'ni yurgizadi (ms -> s)
    const onTick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(onTick);

    // 3) Brauzer tab almashganda vaqt sakrashini o'chirish
    gsap.ticker.lagSmoothing(0);

    // 4) Font/rasm yuklangach trigger pozitsiyalarini qayta hisoblash
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh);
    if (document.fonts?.ready) document.fonts.ready.then(refresh).catch(() => {});

    return () => {
      window.removeEventListener('load', refresh);
      gsap.ticker.remove(onTick);
      lenis.off('scroll', onScroll);
      lenis.destroy();
      lenisRef.current = null;
      // Trigger'larni ham tozalash: unmount bo'lgan komponent triggerlari osilib qolmasin.
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, [options]);

  return lenisRef;
}

/** Lenis'ni ScrollTrigger trigger'iga bog'lash (pin/scrub animatsiyalar uchun). */
export function linkScrollTrigger(
  lenis: Lenis | null,
  trigger: HTMLElement | string,
  animation: gsap.core.Timeline | gsap.core.Tween,
  vars: ScrollTrigger.Vars = {},
) {
  if (!lenis) return null;

  return ScrollTrigger.create({
    trigger,
    animation,
    start: 'top bottom',
    end: 'bottom top',
    scrub: true,
    ...vars,
    onEnter: () => lenis.start(),
    onLeave: () => lenis.stop(),
    onEnterBack: () => lenis.start(),
    onLeaveBack: () => lenis.stop(),
  });
}

/**
 * Misol komponent:
 *
 * export default function Page() {
 *   const lenis = useLenisScroll();
 *   useEffect(() => {
 *     gsap.from('.hero h1', { y: 80, opacity: 0, duration: 1, ease: 'power3.out' });
 *   }, []);
 *   return <main>...</main>;
 * }
 */
