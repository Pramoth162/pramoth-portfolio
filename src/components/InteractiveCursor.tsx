"use client";

import React, { useEffect, useState } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from "framer-motion";

type CursorTargetState = "default" | "interactive" | "card" | "text";

export function InteractiveCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [targetState, setTargetState] = useState<CursorTargetState>("default");

  const mouseX = useMotionValue(-200);
  const mouseY = useMotionValue(-200);

  // Inner dot: crisp, responsive spring
  const dotX = useSpring(mouseX, { stiffness: 900, damping: 45, mass: 0.35 });
  const dotY = useSpring(mouseY, { stiffness: 900, damping: 45, mass: 0.35 });

  // Outer trailing ring & spotlight: smooth velvet lag
  const ringX = useSpring(mouseX, { stiffness: 210, damping: 24, mass: 0.65 });
  const ringY = useSpring(mouseY, { stiffness: 210, damping: 24, mass: 0.65 });

  const spotlightBg = useMotionTemplate`radial-gradient(540px circle at ${ringX}px ${ringY}px, rgba(220, 38, 70, 0.1), rgba(159, 18, 57, 0.04) 38%, transparent 72%)`;

  useEffect(() => {
    if (typeof window === "undefined") return;

    const mediaQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const syncDeviceSupport = () => {
      const isDesktopPointer = mediaQuery.matches && !reducedMotionQuery.matches;
      setEnabled(isDesktopPointer);
      if (isDesktopPointer) {
        document.documentElement.classList.add("custom-cursor-active");
      } else {
        document.documentElement.classList.remove("custom-cursor-active");
      }
    };

    syncDeviceSupport();

    const handleTouchStart = () => {
      setEnabled(false);
      document.documentElement.classList.remove("custom-cursor-active");
    };

    mediaQuery.addEventListener("change", syncDeviceSupport);
    reducedMotionQuery.addEventListener("change", syncDeviceSupport);
    window.addEventListener("touchstart", handleTouchStart, { passive: true });

    return () => {
      document.documentElement.classList.remove("custom-cursor-active");
      mediaQuery.removeEventListener("change", syncDeviceSupport);
      reducedMotionQuery.removeEventListener("change", syncDeviceSupport);
      window.removeEventListener("touchstart", handleTouchStart);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const handleMouseMove = (event: MouseEvent) => {
      mouseX.set(event.clientX);
      mouseY.set(event.clientY);
      if (!visible) setVisible(true);

      const target = event.target as HTMLElement | null;
      if (!target) {
        setTargetState("default");
        return;
      }

      if (target.closest("input, textarea")) {
        setTargetState("text");
      } else if (target.closest("a, button, [role='tab'], [data-magnetic]")) {
        setTargetState("interactive");
      } else if (target.closest("[data-cursor='card']")) {
        setTargetState("card");
      } else {
        setTargetState("default");
      }
    };

    const handleMouseLeave = () => setVisible(false);
    const handleMouseEnter = () => setVisible(true);
    const handleMouseDown = () => setPressed(true);
    const handleMouseUp = () => setPressed(false);

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [enabled, mouseX, mouseY, visible]);

  if (!enabled) return null;

  const ringScale =
    pressed
      ? 0.85
      : targetState === "interactive"
        ? 1.55
        : targetState === "card"
          ? 1.8
          : targetState === "text"
            ? 0.7
            : 1;

  const dotScale =
    pressed ? 1.35 : targetState === "interactive" ? 0.6 : 1;

  return (
    <>
      {/* Cursor-following background radial spotlight */}
      <motion.div
        aria-hidden="true"
        style={{
          background: spotlightBg,
          opacity: visible ? 1 : 0,
        }}
        className="pointer-events-none fixed inset-0 z-30 transition-opacity duration-300"
      />

      {/* Trailing outer ring */}
      <motion.div
        aria-hidden="true"
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          scale: ringScale,
          opacity: visible ? 1 : 0,
          borderColor:
            targetState === "interactive"
              ? "rgba(251, 113, 133, 0.9)"
              : targetState === "card"
                ? "rgba(220, 38, 70, 0.7)"
                : "rgba(251, 113, 133, 0.55)",
          backgroundColor:
            targetState === "interactive"
              ? "rgba(220, 38, 70, 0.14)"
              : targetState === "card"
                ? "rgba(220, 38, 70, 0.08)"
                : "rgba(220, 38, 70, 0.02)",
        }}
        transition={{ type: "spring", stiffness: 320, damping: 26 }}
        className="pointer-events-none fixed left-0 top-0 z-[9998] h-9 w-9 rounded-full border shadow-[0_0_22px_rgba(220,38,70,0.3)] backdrop-blur-[1px]"
      />

      {/* Glowing core dot */}
      <motion.div
        aria-hidden="true"
        style={{
          x: dotX,
          y: dotY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          scale: dotScale,
          opacity: visible ? 1 : 0,
        }}
        transition={{ type: "spring", stiffness: 500, damping: 28 }}
        className="pointer-events-none fixed left-0 top-0 z-[9999] h-2 w-2 rounded-full bg-[#FB7185] shadow-[0_0_14px_3px_rgba(244,63,94,0.85)]"
      />
    </>
  );
}
