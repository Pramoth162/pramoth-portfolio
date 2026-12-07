"use client";

import React, { useEffect, useRef } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  type Variants,
} from "framer-motion";

export const EASE_EXECUTIVE = [0.22, 1, 0.36, 1] as const;

export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 22, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.48,
      ease: EASE_EXECUTIVE,
    },
  },
};

export const sectionHeaderReveal: Variants = {
  hidden: { opacity: 0, y: 18, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: EASE_EXECUTIVE,
    },
  },
};

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed left-0 right-0 top-0 z-50 h-[2.5px] origin-left bg-gradient-to-r from-[#9F1239] via-[#DC2646] to-[#FB7185] shadow-[0_0_12px_rgba(220,38,70,0.75)]"
    />
  );
}

export function AmbientBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <motion.div
        animate={{
          x: [0, 40, -24, 0],
          y: [0, -28, 20, 0],
          rotate: [0, 6, -4, 0],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -left-32 top-20 h-[440px] w-[440px] rounded-full bg-[#9F1239]/[0.14] blur-[125px]"
      />
      <motion.div
        animate={{
          x: [0, -42, 24, 0],
          y: [0, 30, -22, 0],
          rotate: [0, -6, 5, 0],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -right-32 top-[44%] h-[480px] w-[480px] rounded-full bg-[#DC2646]/[0.1] blur-[135px]"
      />
      <motion.div
        animate={{
          x: [0, 26, -26, 0],
          y: [0, -20, 16, 0],
        }}
        transition={{
          duration: 16,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-12 left-1/3 h-[340px] w-[340px] rounded-full bg-[#FB7185]/[0.06] blur-[120px]"
      />
    </div>
  );
}

interface MagneticWrapperProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;
}

export function MagneticWrapper({
  children,
  className = "",
  strength = 0.28,
}: MagneticWrapperProps) {
  const ref = useRef<HTMLDivElement>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 320, damping: 20, mass: 0.4 });
  const y = useSpring(rawY, { stiffness: 320, damping: 20, mass: 0.4 });

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const offsetX = event.clientX - (rect.left + rect.width / 2);
    const offsetY = event.clientY - (rect.top + rect.height / 2);
    rawX.set(Math.max(-12, Math.min(12, offsetX * strength)));
    rawY.set(Math.max(-10, Math.min(10, offsetY * strength)));
  };

  const handlePointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <motion.div
      ref={ref}
      data-magnetic="true"
      style={{ x, y }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`inline-flex ${className}`}
    >
      {children}
    </motion.div>
  );
}

interface AntiGravityFloatProps {
  children: React.ReactNode;
  className?: string;
  floatDistance?: number;
  floatDuration?: number;
  rotateRange?: number;
  repelRadius?: number;
  repelStrength?: number;
}

export function AntiGravityFloat({
  children,
  className = "",
  floatDistance = 6,
  floatDuration = 6.5,
  rotateRange = 0.8,
  repelRadius = 190,
  repelStrength = 14,
}: AntiGravityFloatProps) {
  const ref = useRef<HTMLDivElement>(null);

  const repelX = useMotionValue(0);
  const repelY = useMotionValue(0);
  const springX = useSpring(repelX, { stiffness: 160, damping: 18, mass: 0.6 });
  const springY = useSpring(repelY, { stiffness: 160, damping: 18, mass: 0.6 });

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");

    const handleWindowMove = (event: MouseEvent) => {
      if (!mq.matches || !ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const dx = centerX - event.clientX;
      const dy = centerY - event.clientY;
      const distance = Math.hypot(dx, dy);

      if (distance > 0 && distance < repelRadius) {
        const force = (1 - distance / repelRadius) * repelStrength;
        repelX.set((dx / distance) * force);
        repelY.set((dy / distance) * force);
      } else {
        repelX.set(0);
        repelY.set(0);
      }
    };

    const handleMediaChange = () => {
      if (!mq.matches) {
        repelX.set(0);
        repelY.set(0);
      }
    };

    window.addEventListener("mousemove", handleWindowMove, { passive: true });
    mq.addEventListener("change", handleMediaChange);
    return () => {
      window.removeEventListener("mousemove", handleWindowMove);
      mq.removeEventListener("change", handleMediaChange);
    };
  }, [repelRadius, repelStrength, repelX, repelY]);

  return (
    <motion.div
      ref={ref}
      style={{ x: springX, y: springY }}
      className={className}
    >
      <motion.div
        animate={{
          y: [0, -floatDistance, 0, floatDistance * 0.5, 0],
          rotate: [-rotateRange * 0.5, rotateRange, 0, -rotateRange, -rotateRange * 0.5],
        }}
        transition={{
          duration: floatDuration,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
  glass?: boolean;
  tilt?: boolean;
}

export function SpotlightCard({
  children,
  className = "",
  spotlightColor = "rgba(220, 38, 70, 0.16)",
  glass = false,
  tilt = true,
}: SpotlightCardProps) {
  const mouseX = useMotionValue(-350);
  const mouseY = useMotionValue(-350);

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rotateX = useSpring(rawRotateX, { stiffness: 240, damping: 24 });
  const rotateY = useSpring(rawRotateY, { stiffness: 240, damping: 24 });

  const background = useMotionTemplate`radial-gradient(380px circle at ${mouseX}px ${mouseY}px, ${spotlightColor}, transparent 75%)`;
  const borderGlow = useMotionTemplate`radial-gradient(280px circle at ${mouseX}px ${mouseY}px, rgba(251, 113, 133, 0.38), transparent 72%)`;

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    const localX = event.clientX - rect.left;
    const localY = event.clientY - rect.top;
    mouseX.set(localX);
    mouseY.set(localY);

    if (tilt && rect.width > 0 && rect.height > 0) {
      const nx = (localX / rect.width - 0.5) * 2;
      const ny = (localY / rect.height - 0.5) * 2;
      rawRotateX.set(-ny * 4.5);
      rawRotateY.set(nx * 4.5);
    }
  };

  const handlePointerLeave = () => {
    mouseX.set(-350);
    mouseY.set(-350);
    rawRotateX.set(0);
    rawRotateY.set(0);
  };

  return (
    <motion.div
      data-cursor="card"
      variants={staggerItem}
      whileHover={{ y: -4 }}
      style={
        tilt
          ? {
              transformPerspective: 900,
              rotateX,
              rotateY,
              transformStyle: "preserve-3d",
            }
          : undefined
      }
      transition={{ type: "spring", stiffness: 300, damping: 24 }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`surface-card surface-card-interactive ${
        glass ? "surface-card-glass" : ""
      } group relative overflow-hidden ${className}`}
    >
      {/* Subtle border highlight glow */}
      <motion.div
        aria-hidden="true"
        style={{ background: borderGlow }}
        className="pointer-events-none absolute -inset-px rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
      {/* Inner surface radial spotlight */}
      <motion.div
        aria-hidden="true"
        style={{ background }}
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
}
