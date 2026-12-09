import gsap from 'gsap';

/**
 * Cinematic Hero Animation Timeline
 * Choreography:
 * 1. Close-up cinematic shot of dirty vehicle
 * 2. Camera slowly moves towards car (scale & translation)
 * 3. Cinematic light travels over bodywork
 * 4. Foam wash effect spreads
 * 5. Water rinse clears away foam
 * 6. Flawless polished red vehicle emerges
 * 7. Headline reveals word by word
 * 8. CTA buttons entrance
 */
export function initHeroAnimation({
  containerRef,
  carRef,
  lightBeamRef,
  headlineRef,
  subtextRef,
  ctaRef,
  onStageChange
}) {
  if (!containerRef) return null;

  const tl = gsap.timeline({
    defaults: { ease: 'power3.out' }
  });

  // Initial state
  gsap.set(headlineRef?.children || [], { opacity: 0, y: 30 });
  gsap.set(subtextRef, { opacity: 0, y: 20 });
  gsap.set(ctaRef, { opacity: 0, y: 20 });

  tl.to(carRef, {
    scale: 1.05,
    duration: 3,
    ease: 'power2.inOut'
  }, 0);

  if (lightBeamRef) {
    tl.fromTo(lightBeamRef, 
      { left: '-20%', opacity: 0 },
      { left: '120%', opacity: 0.9, duration: 2, ease: 'power2.inOut' },
      0.8
    );
  }

  // Headline word by word reveal
  if (headlineRef?.children) {
    tl.to(headlineRef.children, {
      opacity: 1,
      y: 0,
      stagger: 0.15,
      duration: 1,
      ease: 'power3.out'
    }, 1.8);
  }

  // Subtext reveal
  if (subtextRef) {
    tl.to(subtextRef, {
      opacity: 1,
      y: 0,
      duration: 0.8
    }, '-=0.5');
  }

  // CTA buttons entrance
  if (ctaRef) {
    tl.to(ctaRef, {
      opacity: 1,
      y: 0,
      duration: 0.8
    }, '-=0.4');
  }

  return tl;
}
