import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Initializes editorial scroll triggers, fade reveals, and counters
 */
export function initScrollAnimations() {
  const elements = document.querySelectorAll('[data-scroll-reveal]');
  elements.forEach((el) => {
    gsap.fromTo(el,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          toggleActions: 'play none none reverse'
        }
      }
    );
  });
}

/**
 * Animate defect counter from start to target value based on scroll or slider
 */
export function animateCounter({
  element,
  start = 3386,
  end = 0,
  duration = 2.5,
  trigger
}) {
  if (!element) return null;

  const obj = { val: start };
  return gsap.to(obj, {
    val: end,
    duration,
    ease: 'power2.out',
    scrollTrigger: trigger ? {
      trigger,
      start: 'top 75%',
      toggleActions: 'play none none reset'
    } : undefined,
    onUpdate: () => {
      element.innerText = Math.round(obj.val).toLocaleString();
    }
  });
}
