"use client";

import * as React from "react";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useScroll,
  useSpring,
} from "framer-motion";

/* -------------------------------------------------------------------------- */
/* 1. Hairline Top Scroll Progress Bar                                        */
/* -------------------------------------------------------------------------- */
export function ScrollProgressBar({ tint = "#62c8d4" }: { tint?: string }) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{
        scaleX,
        background: `linear-gradient(90deg, rgba(255,255,255,0.45), ${tint}, #ffffff)`,
        boxShadow: `0 0 12px ${tint}80`,
      }}
      className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[2px] origin-left"
    />
  );
}

/* -------------------------------------------------------------------------- */
/* 2. Smooth Agenciy Custom Cursor (Desktop Pointer Only)                     */
/* -------------------------------------------------------------------------- */
export function CustomCursor({
  enabled = true,
  tint = "#62c8d4",
}: {
  enabled?: boolean;
  tint?: string;
}) {
  const [visible, setVisible] = React.useState(false);
  const [cursorLabel, setCursorLabel] = React.useState("");
  const [hovering, setHovering] = React.useState(false);
  const [canUse, setCanUse] = React.useState(false);

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);
  const ringX = useSpring(rawX, { stiffness: 260, damping: 28, mass: 0.45 });
  const ringY = useSpring(rawY, { stiffness: 260, damping: 28, mass: 0.45 });

  React.useEffect(() => {
    if (!enabled) return;
    const fine = window.matchMedia("(pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!fine.matches || reduced.matches) return;
    setCanUse(true);

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;
      const labeled = target.closest("[data-cursor]") as HTMLElement | null;
      if (labeled) {
        setCursorLabel(labeled.dataset.cursor || "");
        setHovering(true);
        return;
      }
      const interactive = target.closest(
        "a, button, [role='button'], input, textarea",
      );
      setCursorLabel("");
      setHovering(Boolean(interactive));
    };

    const onLeave = () => setVisible(false);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [enabled, rawX, rawY]);

  if (!enabled || !canUse) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[80]">
      {/* Center crisp dot */}
      <motion.div
        style={{ x: rawX, y: rawY, opacity: visible && !cursorLabel ? 1 : 0 }}
        className="fixed top-0 left-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white mix-blend-difference"
      />

      {/* Trailing spring ring / expanding pill */}
      <motion.div
        style={{ x: ringX, y: ringY, opacity: visible ? 1 : 0 }}
        animate={{
          width: cursorLabel ? 76 : hovering ? 46 : 28,
          height: cursorLabel ? 32 : hovering ? 46 : 28,
          backgroundColor: cursorLabel
            ? "rgba(255,255,255,0.95)"
            : hovering
              ? `${tint}22`
              : "rgba(255,255,255,0)",
          borderColor: cursorLabel
            ? "rgba(255,255,255,0.95)"
            : hovering
              ? tint
              : "rgba(255,255,255,0.35)",
        }}
        transition={{ type: "spring", stiffness: 320, damping: 26 }}
        className="fixed top-0 left-0 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border backdrop-blur-[2px]"
      >
        {cursorLabel ? (
          <span className="text-[10px] font-semibold tracking-[0.16em] text-black uppercase">
            {cursorLabel}
          </span>
        ) : null}
      </motion.div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. Magnetic Micro-Interaction Wrapper                                      */
/* -------------------------------------------------------------------------- */
export function Magnetic({
  children,
  strength = 0.22,
  className = "",
}: {
  children: React.ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = React.useRef<HTMLDivElement | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 18, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 260, damping: 18, mass: 0.4 });

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    x.set(dx * strength);
    y.set(dy * strength);
  };

  const onLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      style={{ x: sx, y: sy }}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={`inline-flex ${className}`}
    >
      {children}
    </motion.div>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. Interactive Radial Spotlight Glare Surface                              */
/* -------------------------------------------------------------------------- */
export function SpotlightCard({
  children,
  className = "",
  tint = "#62c8d4",
}: {
  children: React.ReactNode;
  className?: string;
  tint?: string;
}) {
  const [pos, setPos] = React.useState({ x: 50, y: 50, active: false });

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    setPos({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  return (
    <div
      onPointerMove={onMove}
      onPointerLeave={() => setPos((p) => ({ ...p, active: false }))}
      className={`relative overflow-hidden ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          opacity: pos.active ? 1 : 0,
          background: `radial-gradient(360px circle at ${pos.x}% ${pos.y}%, ${tint}1e, transparent 62%)`,
        }}
      />
      {children}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 5. Smooth Scroll-Triggered Count-Up Metric                                 */
/* -------------------------------------------------------------------------- */
export function CountUpMetric({ value }: { value: string }) {
  const ref = React.useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [display, setDisplay] = React.useState(value);

  React.useEffect(() => {
    if (!inView) return;
    const match = value.match(/^([^\d]*)(\d+(?:\.\d+)?)(.*)$/);
    if (!match) {
      setDisplay(value);
      return;
    }
    const [, prefix, numStr, suffix] = match;
    const target = Number(numStr);
    const decimals = numStr.includes(".") ? numStr.split(".")[1].length : 0;

    const controls = animate(0, target, {
      duration: 1.4,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => {
        setDisplay(`${prefix}${latest.toFixed(decimals)}${suffix}`);
      },
    });
    return () => controls.stop();
  }, [inView, value]);

  return <span ref={ref}>{display}</span>;
}
