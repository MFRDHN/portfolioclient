"use client";

import { motion, useReducedMotion } from "framer-motion";

const DARK_ORBS = [
  {
    className:
      "left-[12%] top-[18%] w-[34vw] max-w-[420px] aspect-square bg-red-600/[0.14] blur-[100px]",
    animate: {
      x: ["0%", "38%", "-14%", "24%", "0%"],
      y: ["0%", "-18%", "24%", "10%", "0%"],
      scale: [1, 1.18, 0.92, 1.08, 1],
      opacity: [0.55, 0.85, 0.5, 0.75, 0.55],
    },
    duration: 19,
  },
  {
    className:
      "right-[10%] bottom-[15%] w-[38vw] max-w-[460px] aspect-square bg-[#950101]/[0.2] blur-[115px]",
    animate: {
      x: ["0%", "-32%", "16%", "-20%", "0%"],
      y: ["0%", "20%", "-24%", "-8%", "0%"],
      scale: [1, 0.9, 1.16, 0.96, 1],
      opacity: [0.5, 0.8, 0.6, 0.85, 0.5],
    },
    duration: 23,
  },
  {
    className:
      "left-[38%] top-[28%] w-[28vw] max-w-[360px] aspect-square bg-[#dc2626]/[0.11] blur-[95px]",
    animate: {
      x: ["0%", "-26%", "30%", "-10%", "0%"],
      y: ["0%", "22%", "-16%", "28%", "0%"],
      scale: [0.95, 1.14, 0.88, 1.1, 0.95],
      opacity: [0.45, 0.75, 0.5, 0.7, 0.45],
    },
    duration: 29,
  },
];

const LIGHT_ORBS = [
  {
    ...DARK_ORBS[0],
    className:
      "left-[12%] top-[18%] w-[34vw] max-w-[420px] aspect-square bg-red-600/[0.08] blur-[110px]",
  },
  {
    ...DARK_ORBS[1],
    className:
      "right-[10%] bottom-[15%] w-[38vw] max-w-[460px] aspect-square bg-[#950101]/[0.09] blur-[120px]",
  },
  {
    ...DARK_ORBS[2],
    className:
      "left-[38%] top-[28%] w-[28vw] max-w-[360px] aspect-square bg-red-500/[0.07] blur-[100px]",
  },
];

interface AmbientRedGlowProps {
  tone?: "dark" | "light";
  className?: string;
}

export default function AmbientRedGlow({ tone = "dark", className = "" }: AmbientRedGlowProps) {
  const shouldReduceMotion = useReducedMotion();
  const orbs = tone === "light" ? LIGHT_ORBS : DARK_ORBS;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 z-0 ${className}`}
    >
      {orbs.map((orb, idx) => (
        <motion.div
          key={idx}
          className={`absolute rounded-full will-change-transform ${orb.className}`}
          animate={shouldReduceMotion ? undefined : orb.animate}
          transition={
            shouldReduceMotion
              ? undefined
              : {
                  duration: orb.duration,
                  repeat: Infinity,
                  ease: "easeInOut",
                }
          }
        />
      ))}
    </div>
  );
}

