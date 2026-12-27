import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';
import { useHasFinePointer, usePrefersReducedMotion } from '../lib/hooks';

/* Quiet, spring-damped amber cursor glow across the whole page on desktop. */
export const CursorGlow: React.FC = () => {
  const finePointer = useHasFinePointer();
  const reduced = usePrefersReducedMotion();
  const [visible, setVisible] = useState(false);

  const rawX = useMotionValue(-400);
  const rawY = useMotionValue(-400);
  const x = useSpring(rawX, { stiffness: 170, damping: 28, mass: 0.4 });
  const y = useSpring(rawY, { stiffness: 170, damping: 28, mass: 0.4 });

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
      className="fixed left-0 top-0 z-[5] h-[520px] w-[520px] pointer-events-none rounded-full transition-opacity duration-300"
      style={{
        x,
        y,
        translateX: '-50%',
        translateY: '-50%',
        opacity: visible ? 1 : 0,
        background:
          'radial-gradient(circle, rgba(223, 165, 93, 0.095) 0%, rgba(223, 165, 93, 0.035) 38%, transparent 68%)',
        willChange: 'transform, opacity',
      }}
    />
  );
};
