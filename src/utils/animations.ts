import type { Transition, Variants } from 'motion/react';

export const BOUTIQUE_EASE = [0.22, 1, 0.36, 1] as const;

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.12,
} as const;

export const quickTransition: Transition = {
  duration: 0.22,
  ease: BOUTIQUE_EASE,
};

export const gentleRevealTransition: Transition = {
  duration: 0.68,
  ease: BOUTIQUE_EASE,
};

export const fadeInUpVariants: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: gentleRevealTransition,
  },
};

export const staggerContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.05,
    },
  },
};

export const cardItemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.64,
      ease: BOUTIQUE_EASE,
    },
  },
};

export const imageRevealVariants: Variants = {
  hidden: { opacity: 0, scale: 1.07 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.72,
      ease: BOUTIQUE_EASE,
    },
  },
};
