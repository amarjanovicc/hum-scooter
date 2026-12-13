/**
 * Page motion (GSAP). Runs only when the visitor has not asked for reduced motion; otherwise
 * the page is fully static and every element is visible from the first paint.
 */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
const root = document.documentElement;
const mm = gsap.matchMedia();

mm.add('(prefers-reduced-motion: no-preference)', () => {
  const hero = gsap.utils.toArray<HTMLElement>('[data-hero]');
  const reveals = gsap.utils.toArray<HTMLElement>('[data-reveal]');
  // Hand visibility over to GSAP inline styles before the CSS guard goes away.
  gsap.set([...hero, ...reveals], { autoAlpha: 0 });
  root.classList.remove('motion');

  // Hero: lines rise in, the scooter rolls in from the right with its wheels turning.
  const tl = gsap.timeline({ defaults: { ease: 'expo.out', duration: 1.1 } });
  tl.fromTo(hero, { y: 28 }, { y: 0, autoAlpha: 1, stagger: 0.08 }, 0.1);
  const scooter = document.querySelector('[data-hero-scooter]');
  if (scooter) {
    tl.from(scooter, { xPercent: 35, autoAlpha: 0, duration: 1.6 }, 0);
    tl.from(
      scooter.querySelectorAll('[data-wheel]'),
      { rotation: 300, svgOrigin: undefined, transformOrigin: '50% 50%', duration: 1.6 },
      0,
    );
  }

  // Everything else fades up as it scrolls into view.
  ScrollTrigger.batch(reveals, {
    start: 'top 88%',
    once: true,
    onEnter: (batch) =>
      gsap.fromTo(
        batch,
        { y: 24 },
        { y: 0, autoAlpha: 1, duration: 0.9, ease: 'expo.out', stagger: 0.07 },
      ),
  });

  // Stat counters.
  gsap.utils.toArray<HTMLElement>('[data-count]').forEach((el) => {
    const target = Number(el.dataset.count);
    const counter = { n: 0 };
    gsap.to(counter, {
      n: target,
      duration: 1.4,
      ease: 'power2.out',
      scrollTrigger: { trigger: el, start: 'top 92%', once: true },
      onUpdate: () => {
        el.textContent = String(Math.round(counter.n));
      },
    });
  });

  // Motor: parts start assembled inside the wheel and come apart as you scroll.
  const motor = document.querySelector('[data-motor]');
  if (motor) {
    const parts = gsap.utils.toArray<SVGGElement>(motor.querySelectorAll('[data-part]'));
    const nums = motor.querySelectorAll('[data-num]');
    const scrub = gsap.timeline({
      scrollTrigger: { trigger: motor, start: 'top 75%', end: 'center 45%', scrub: 0.6 },
    });
    parts.forEach((part) => {
      scrub.from(part, { x: Number(part.dataset.offset), ease: 'power2.inOut' }, 0);
    });
    scrub.from(nums, { autoAlpha: 0, y: 10, stagger: 0.05 }, 0.6);
  }

  return () => root.classList.remove('motion');
});

// Reduced motion (or a change to it): make sure nothing stays hidden.
mm.add('(prefers-reduced-motion: reduce)', () => {
  root.classList.remove('motion');
});
