import { useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useRouteAnimations(root, ready) {
  useLayoutEffect(() => {
    if (!ready || !root.current) return;
    const el = root.current;
    const $ = (selector) => el.querySelector(selector);
    const $$ = (selector) => Array.from(el.querySelectorAll(selector));
    const motion = window.matchMedia?.('(prefers-reduced-motion: reduce)') || { matches: false };
    const ctx = gsap.context(() => {
      if (motion.matches) {
        if ($('.stamp')) gsap.set($('.stamp'), { opacity: 1, scale: 1 });
        return;
      }
      // Keep scroll animations; the hero remains fully visible during the intro handoff.
      $$('.rv').forEach(e => gsap.from(e, { y: 50, opacity: 0, duration: .9, ease: 'power3.out', scrollTrigger: { trigger: e, start: 'top 90%' } }));
      if ($('.rt')) ScrollTrigger.create({ start: 0, end: 'max', onUpdate: s => { $('.rt').style.top = `${s.progress * 100}%`; } });
      if ($('.stamp') && $('.mf')) {
        gsap.to($('.stamp'), { opacity: 1, scale: 1, duration: .4, ease: 'back.out(3)', scrollTrigger: { trigger: $('.mf'), start: 'top 70%' } });
        gsap.from($('.stamp'), { scale: 2.4, scrollTrigger: { trigger: $('.mf'), start: 'top 70%' } });
      }
      if ($('.ck')) gsap.from($$('.ck u'), { scale: 0, stagger: .2, ease: 'back.out(3)', scrollTrigger: { trigger: $('.ck'), start: 'top 85%' } });
    }, el);
    const faqTweens = new Map();
    const handlers = $$('.q button').map(button => {
      const handler = () => {
        const q = button.parentElement;
        const answer = q.querySelector('.a');
        const open = q.classList.toggle('o');
        button.setAttribute('aria-expanded', String(open));
        faqTweens.get(answer)?.kill();
        faqTweens.set(answer, gsap.to(answer, { height: open ? 'auto' : 0, duration: motion.matches ? 0 : .4, overwrite: true, onComplete: () => ScrollTrigger.refresh() }));
      };
      button.addEventListener('click', handler);
      return [button, handler];
    });
    let alive = true;
    document.fonts?.ready.then(() => { if (alive) ScrollTrigger.refresh(); });
    const raf = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      handlers.forEach(([button, handler]) => button.removeEventListener('click', handler));
      faqTweens.forEach(tween => tween.kill());
      ctx.revert();
      if ($('.rt')) $('.rt').style.top = '';
    };
  }, [root, ready]);
}