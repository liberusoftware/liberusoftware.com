import React from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';

/**
 * Restrained architectural coordinate grid canvas aligned with Midnight Ink (#101923).
 * Zero glowing blobs, zero neon clutter, strictly compositor-only scroll parallax.
 */
export function AmbientBackground() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 30,
    mass: 0.35,
  });

  const gridY = useTransform(smoothProgress, [0, 1], ['0px', '-48px']);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#101923]"
    >
      <motion.div
        style={
          prefersReducedMotion
            ? {
                backgroundImage:
                  'linear-gradient(to right, rgba(170, 181, 194, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(170, 181, 194, 0.05) 1px, transparent 1px)',
                backgroundSize: '64px 64px',
              }
            : {
                y: gridY,
                backgroundImage:
                  'linear-gradient(to right, rgba(170, 181, 194, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(170, 181, 194, 0.05) 1px, transparent 1px)',
                backgroundSize: '64px 64px',
              }
        }
        className="absolute inset-x-0 -top-16 -bottom-16 opacity-80 will-change-transform"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 55% at 50% 0%, rgba(145, 168, 255, 0.055) 0%, transparent 70%)',
        }}
      />
    </div>
  );
}
