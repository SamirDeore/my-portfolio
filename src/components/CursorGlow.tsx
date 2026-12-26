import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';
import { useHasFinePointer, usePrefersReducedMotion } from '../lib/hooks';

/* Subtle orange/amber cursor shine following the pointer across the entire page.
   Mirrors the hover glow from the project cards without competing with text. */
export const CursorGlow: React.FC = () => {
  const finePointer = useHasFinePointer();
  const reduced = usePrefersReducedMotion();
  const [visible, setVisible] = useState(false);

  const rawX = useMotionValue(-400);
  const rawY = useMotionValue(-400);
  const x = useSpring(rawX, { stiffness: 180, damping: 28, mass: 0.4 });
  const y = useSpring(rawY, { stiffness: 180, damping: 28, mass: 0.4 });

  useEffect(() => {
    if (!finePointer || reduced) return;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      setVisible(true);
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [finePointer, reduced, rawX, rawY]);

  if (!finePointer || reduced) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="fixed left-0 top-0 z-[5] h-[540px] w-[540px] pointer-events-none rounded-full transition-opacity duration-300"
      style={{
        x,
        y,
        translateX: '-50%',
        translateY: '-50%',
        opacity: visible ? 1 : 0,
        background:
          'radial-gradient(circle, rgba(224, 164, 88, 0.14) 0%, rgba(224, 164, 88, 0.06) 36%, transparent 68%)',
        willChange: 'transform, opacity',
      }}
    />
  );
};
