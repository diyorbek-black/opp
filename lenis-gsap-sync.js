/**
 * lenis-gsap-sync.js
 * Framework-agnostik Lenis + GSAP ScrollTrigger sinxronizatsiyasi.
 *
 * O'rnatish:  npm i gsap lenis
 * Ishlatish:
 *   import { initLenisGSAP } from './lenis-gsap-sync.js';
 *   const smooth = initLenisGSAP();          // sahifa ochilganda
 *   smooth.scrollTo('#pricing');             // istalgan joydan
 *   smooth.destroy();                        // SPA route change / HMR
 *
 * Nega shunday:
 *   - autoRaf: false      -> Lenis o'z raf loopini ochmaydi
 *   - gsap.ticker.add     -> bitta vaqt manbai, GSAP animatsiyalar bilan bir xil kadr
 *   - lagSmoothing(0)     -> tab almashganda "sakrash" yo'q
 *   - destroy()           -> listener, ticker, ScrollTrigger to'liq tozalanadi (leak yo'q)
 */

import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function initLenisGSAP(options = {}) {
  const lenis = new Lenis({
    autoRaf: false,
    lerp: 0.1,
    smoothWheel: true,
    syncTouch: false,
    ...options,
  });

  const onScroll = () => ScrollTrigger.update();
  lenis.on('scroll', onScroll);

  const onTick = (time) => lenis.raf(time * 1000);
  gsap.ticker.add(onTick);
  gsap.ticker.lagSmoothing(0);

  const refresh = () => ScrollTrigger.refresh();
  window.addEventListener('load', refresh);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(refresh).catch(() => {});

  // Anchor havolalar (<a href="#id">) uchun silliq o'tish
  const onClick = (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (!link) return;
    const id = link.getAttribute('href');
    if (!id || id === '#') return;
    const target = document.querySelector(id);
    if (!target) return;
    event.preventDefault();
    lenis.scrollTo(target, { offset: 0, duration: 1.2 });
  };
  document.addEventListener('click', onClick);

  return {
    lenis,
    scrollTo: (target, opts = {}) => lenis.scrollTo(target, { duration: 1.2, ...opts }),
    stop: () => lenis.stop(),
    start: () => lenis.start(),
    refresh: () => ScrollTrigger.refresh(),
    destroy() {
      document.removeEventListener('click', onClick);
      window.removeEventListener('load', refresh);
      gsap.ticker.remove(onTick);
      lenis.off('scroll', onScroll);
      lenis.destroy();
      ScrollTrigger.getAll().forEach((t) => t.kill());
    },
  };
}

export default initLenisGSAP;
