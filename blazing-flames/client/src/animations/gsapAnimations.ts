import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const animateHero = (container: string) => {
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

  tl.fromTo(
    `${container} .hero-bg`,
    { scale: 1.2, opacity: 0 },
    { scale: 1, opacity: 1, duration: 1.8 }
  )
    .fromTo(
      `${container} .hero-gold-particles`,
      { opacity: 0 },
      { opacity: 1, duration: 1 },
      '-=1'
    )
    .fromTo(
      `${container} .hero-logo`,
      { scale: 0, opacity: 0 },
      { scale: 1, opacity: 1, duration: 1.2, ease: 'back.out(1.7)' },
      '-=0.8'
    )
    .fromTo(
      `${container} .hero-headline`,
      { y: 80, opacity: 0 },
      { y: 0, opacity: 1, duration: 1 },
      '-=0.6'
    )
    .fromTo(
      `${container} .hero-subtext`,
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, stagger: 0.2 },
      '-=0.4'
    )
    .fromTo(
      `${container} .hero-cta`,
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, stagger: 0.15 },
      '-=0.3'
    )
    .fromTo(
      `${container} .hero-scroll-indicator`,
      { y: -10, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.5 },
      '-=0.2'
    );

  return tl;
};

export const animateCounters = (
  counters: string,
  values: { element: string; value: number }[]
) => {
  values.forEach(({ element, value }) => {
    const el = document.querySelector(element);
    if (!el) return;

    gsap.fromTo(
      el,
      { textContent: 0 },
      {
        textContent: value,
        duration: 2,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: counters,
          start: 'top 80%',
        },
        snap: { textContent: 1 },
      }
    );
  });
};

export const animateSection = (trigger: string, target: string) => {
  gsap.fromTo(
    target,
    { y: 60, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: 1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger,
        start: 'top 85%',
        toggleActions: 'play none none reverse',
      },
    }
  );
};

export const animateStagger = (trigger: string, targets: string) => {
  gsap.fromTo(
    targets,
    { y: 40, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: 0.8,
      stagger: 0.15,
      ease: 'power3.out',
      scrollTrigger: {
        trigger,
        start: 'top 85%',
        toggleActions: 'play none none reverse',
      },
    }
  );
};

export const horizontalScrollSection = (container: string, wrapper: string) => {
  const sections = gsap.utils.toArray(`${wrapper} > *`);

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: container,
      pin: true,
      scrub: 1,
      start: 'top top',
      end: `+=${(sections.length as number) * 100}%`,
    },
  });

  tl.to(wrapper, {
    x: () =>
      -((sections.length as number) - 1) * (sections[0] as HTMLElement).offsetWidth,
    ease: 'none',
  });

  return tl;
};

export const parallaxBackground = (element: string) => {
  gsap.to(element, {
    y: '30%',
    ease: 'none',
    scrollTrigger: {
      trigger: element,
      start: 'top bottom',
      end: 'bottom top',
      scrub: true,
    },
  });
};