import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Pinned ScrollTrigger for the 6-stage transformation sequence
 * Frame 1 — Dirty Vehicle
 * Frame 2 — Foam Wash
 * Frame 3 — Water Rinse
 * Frame 4 — Clean Vehicle
 * Frame 5 — Paint Polishing
 * Frame 6 — Final Reveal ("EVERY DETAIL MATTERS.")
 */
export function initPinnedTransformation({
  triggerRef,
  pinTargetRef,
  onProgressUpdate,
  totalFrames = 6
}) {
  if (!triggerRef || !pinTargetRef) return null;

  const st = ScrollTrigger.create({
    trigger: triggerRef,
    start: 'top top',
    end: '+=400%', // 4 screens worth of scroll for buttery smooth scrubbing
    pin: pinTargetRef,
    pinSpacing: true,
    scrub: 0.8, // Smooth inertia scrub
    onUpdate: (self) => {
      const progress = self.progress; // 0.0 to 1.0
      const currentFrame = Math.min(
        totalFrames - 1,
        Math.floor(progress * totalFrames)
      );
      if (onProgressUpdate) {
        onProgressUpdate({
          progress,
          currentFrame,
          exactFraction: progress * (totalFrames - 1)
        });
      }
    }
  });

  return st;
}
