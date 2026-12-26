import React, { useRef, useState } from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'motion/react';
import { useHasFinePointer, usePrefersReducedMotion } from '../lib/hooks';

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  featured?: boolean;
}

export const TiltCard: React.FC<TiltCardProps> = ({ children, className = '', featured = false }) => {
  const ref = useRef<HTMLElement>(null);
  const reduced = usePrefersReducedMotion();
  const finePointer = useHasFinePointer();
  const interactive = !reduced && finePointer;
  const [hovered, setHovered] = useState(false);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const mouseX = useMotionValue(50);
  const mouseY = useMotionValue(50);

  const rotateX = useSpring(rawX, { stiffness: 220, damping: 24, mass: 0.5 });
  const rotateY = useSpring(rawY, { stiffness: 220, damping: 24, mass: 0.5 });

  const glowBg = useMotionTemplate`radial-gradient(440px circle at ${mouseX}% ${mouseY}%, var(--accent-glow), transparent 58%)`;

  const handleMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!interactive || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    rawY.set((px - 0.5) * 4.5);
    rawX.set((0.5 - py) * 3.8);
    mouseX.set(px * 100);
    mouseY.set(py * 100);
  };

  const handleLeave = () => {
    setHovered(false);
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <motion.article
      ref={ref}
      onPointerEnter={() => interactive && setHovered(true)}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={
        interactive
          ? {
              rotateX,
              rotateY,
              transformPerspective: 1100,
              transformStyle: 'preserve-3d',
            }
          : undefined
      }
      className={`relative rounded-2xl overflow-hidden transition-colors duration-200 ${
        featured ? 'glass-panel-featured' : 'glass-panel'
      } ${className}`}
    >
      {/* Cursor spotlight glow */}
      {interactive && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            background: glowBg,
            opacity: hovered ? 1 : 0,
          }}
        />
      )}
      <div className="relative z-10">{children}</div>
    </motion.article>
  );
};
