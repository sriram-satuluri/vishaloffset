"use client";

import { useEffect } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";

/**
 * A headline printed like an offset press prints: separate cyan, magenta,
 * yellow and black plates start out of register, then slide into place.
 * Overprinted with multiply, the aligned plates read as solid black.
 * Afterwards the plates drift a few pixels with the cursor.
 */
const PLATES = [
  { color: "var(--color-cyan)",    from: { x: -22, y: -12 }, drift: [-1, -0.6] },
  { color: "var(--color-magenta)", from: { x: 20,  y: 14 },  drift: [1, 0.5] },
  { color: "var(--color-yellow)",  from: { x: 12,  y: -18 }, drift: [0.6, -1] },
  { color: "var(--color-ink)",     from: { x: 0,   y: 0 },   drift: [0, 0] },
] as const;

function Plate({
  text,
  color,
  from,
  drift,
  mx,
  my,
  delay,
  reduce,
  amount,
}: {
  text: string;
  color: string;
  from: { x: number; y: number };
  drift: readonly [number, number];
  mx: MotionValue<number>;
  my: MotionValue<number>;
  delay: number;
  reduce: boolean;
  amount: number;
}) {
  const x = useTransform(mx, (v) => v * drift[0] * amount);
  const y = useTransform(my, (v) => v * drift[1] * amount);
  return (
    <motion.span
      aria-hidden
      className="absolute inset-0 mix-blend-multiply"
      style={{ color }}
      // The black plate is visible from first paint, so the headline never
      // depends on JavaScript loading; only the colour plates fly in.
      initial={reduce || (from.x === 0 && from.y === 0) ? false : { x: from.x, y: from.y, opacity: 0 }}
      animate={{ x: 0, y: 0, opacity: 1 }}
      transition={{ duration: 1.5, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      <motion.span className="block" style={{ x, y }}>
        {text}
      </motion.span>
    </motion.span>
  );
}

export default function RegistrationHeadline({
  text,
  className = "",
  as: Tag = "h1",
  drift = 5,
}: {
  text: string;
  className?: string;
  as?: "h1" | "h2";
  drift?: number;
}) {
  const reduce = useReducedMotion() ?? false;
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const mx = useSpring(rawX, { stiffness: 50, damping: 16 });
  const my = useSpring(rawY, { stiffness: 50, damping: 16 });

  useEffect(() => {
    if (reduce || window.matchMedia("(hover: none)").matches) return;
    const onMove = (e: MouseEvent) => {
      rawX.set((e.clientX / window.innerWidth) * 2 - 1);
      rawY.set((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [reduce, rawX, rawY]);

  return (
    <Tag className={`relative isolate whitespace-pre-line ${className}`}>
      <span className="sr-only">{text}</span>
      {/* Invisible copy reserves the layout box for the absolutely-positioned plates */}
      <span aria-hidden className="invisible block">
        {text}
      </span>
      {PLATES.map((p, i) => (
        <Plate
          key={p.color}
          text={text}
          color={p.color}
          from={p.from}
          drift={p.drift}
          mx={mx}
          my={my}
          delay={0.1 + i * 0.08}
          reduce={reduce}
          amount={drift}
        />
      ))}
    </Tag>
  );
}
