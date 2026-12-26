import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const MEGHANA_LETTERS = "MEGHANA".split("");
const HOSPITAL_LETTERS = "HOSPITAL".split("");

/**
 * Ultra-Premium Cinematic Preloader for Meghana Hospital:
 * 1. Ambient orbital rings + ECG pulse line + Hand rises + Heart & Cross descend with double-beat pulse
 * 2. Logo emblem glides smoothly left with spring physics
 * 3. Letter-by-letter kinetic reveal of "MEGHANA" (Crimson) & "HOSPITAL" (Medical Blue)
 * 4. Smooth curtain-lift transition into the live site
 */
export function LogoPreloader() {
  const [visible, setVisible] = useState(true);
  const [phase, setPhase] = useState("emblem");

  const startSequence = () => {
    setVisible(true);
    setPhase("emblem");
  };

  useEffect(() => {
    const handleReplay = () => startSequence();
    window.addEventListener("replay-meghana-intro", handleReplay);
    return () => window.removeEventListener("replay-meghana-intro", handleReplay);
  }, []);

  useEffect(() => {
    if (!visible) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setPhase("text");
      const quickExit = setTimeout(() => setVisible(false), 600);
      return () => clearTimeout(quickExit);
    }

    const t1 = setTimeout(() => setPhase("moveLeft"), 1150);
    const t2 = setTimeout(() => setPhase("text"), 1500);
    const t3 = setTimeout(() => setPhase("exit"), 3150);
    const t4 = setTimeout(() => setVisible(false), 3750);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, [visible]);

  const isMovedLeft = phase === "moveLeft" || phase === "text" || phase === "exit";
  const showText = phase === "text" || phase === "exit";

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="meghana-preloader"
          initial={{ opacity: 1, y: 0 }}
          animate={
            phase === "exit"
              ? { opacity: 0, y: -28, scale: 1.02 }
              : { opacity: 1, y: 0, scale: 1 }
          }
          exit={{ opacity: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#F8FAFC] overflow-hidden select-none"
          aria-label="Meghana Hospital Loading"
          role="status"
        >
          {/* Ambient Layered Medical Aura */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 50% 45%, rgba(0, 114, 188, 0.09) 0%, rgba(200, 32, 50, 0.05) 38%, rgba(248, 250, 252, 1) 72%)",
            }}
          />

          {/* Subtle Animated ECG Pulse Wave Across Backdrop */}
          <svg
            viewBox="0 0 1200 120"
            fill="none"
            className="pointer-events-none absolute w-[1100px] max-w-none opacity-20"
            aria-hidden="true"
          >
            <motion.path
              d="M0 60 H420 L450 60 L470 25 L495 98 L520 15 L545 85 L565 60 H1200"
              stroke="url(#ecgGrad)"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: [0, 0.9, 0.35] }}
              transition={{ duration: 1.6, ease: "easeInOut" }}
            />
            <defs>
              <linearGradient id="ecgGrad" x1="0" y1="60" x2="1200" y2="60" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#0072BC" stopOpacity="0" />
                <stop offset="40%" stopColor="#0072BC" />
                <stop offset="52%" stopColor="#C82032" />
                <stop offset="100%" stopColor="#C82032" stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>

          {/* Main Centered Flex Lockup */}
          <div className="relative flex items-center justify-center w-full max-w-3xl px-4 sm:px-8">
            {/* Logo Emblem with Orbital Pulse Rings */}
            <motion.div
              layout
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{
                scale: isMovedLeft ? 0.95 : 1.08,
                opacity: 1,
              }}
              transition={{
                layout: { type: "spring", stiffness: 120, damping: 20 },
                scale: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
                opacity: { duration: 0.4 },
              }}
              className="relative z-10 shrink-0 flex items-center justify-center"
            >
              {/* Soft Expanding Pulse Halo Behind Emblem */}
              <motion.div
                initial={{ scale: 0.75, opacity: 0 }}
                animate={{ scale: [0.85, 1.25, 1.1], opacity: [0, 0.35, 0] }}
                transition={{ duration: 1.6, delay: 0.3, ease: "easeOut" }}
                className="absolute w-32 h-36 rounded-full bg-gradient-to-tr from-[#0072BC]/25 to-[#C82032]/25 blur-xl pointer-events-none"
              />

              <svg
                viewBox="0 0 140 164"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="relative w-24 h-28 sm:w-32 sm:h-36 drop-shadow-lg"
              >
                <defs>
                  <linearGradient id="preOvalRim" x1="20" y1="10" x2="120" y2="154" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#FFFFFF" />
                    <stop offset="50%" stopColor="#E2E8F0" />
                    <stop offset="100%" stopColor="#CBD5E1" />
                  </linearGradient>
                  <radialGradient id="preOvalInner" cx="50%" cy="45%" r="55%">
                    <stop offset="0%" stopColor="#FFFFFF" />
                    <stop offset="100%" stopColor="#F8FAFC" />
                  </radialGradient>
                </defs>

                {/* Oval Medallion */}
                <motion.ellipse
                  cx="70"
                  cy="82"
                  rx="63"
                  ry="75"
                  fill="url(#preOvalInner)"
                  stroke="url(#preOvalRim)"
                  strokeWidth="5"
                  initial={{ scale: 0.78, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  style={{ transformOrigin: "70px 82px" }}
                />

                {/* 1A: Crimson Heart with Realistic Double-Beat Pulse */}
                <motion.g
                  initial={{ y: -26, scale: 0.55, opacity: 0 }}
                  animate={{
                    y: 0,
                    scale: [0.55, 1.13, 0.96, 1.07, 1],
                    opacity: 1,
                  }}
                  transition={{
                    duration: 1.05,
                    delay: 0.18,
                    times: [0, 0.45, 0.65, 0.82, 1],
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{ transformOrigin: "70px 58px" }}
                >
                  <path
                    d="M70 84C70 84 42 66.5 42 48.5C42 39.4 49.2 32 58.2 32C63.6 32 68.1 34.8 70 39C71.9 34.8 76.4 32 81.8 32C90.8 32 98 39.4 98 48.5C98 66.5 70 84 70 84Z"
                    fill="#C82032"
                  />
                  {/* White Cross pops in cleanly */}
                  <motion.g
                    initial={{ scale: 0, rotate: -45 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ duration: 0.55, delay: 0.45, type: "spring", stiffness: 220, damping: 16 }}
                    style={{ transformOrigin: "70px 54px" }}
                  >
                    <rect x="65.8" y="43" width="8.4" height="22" rx="1.4" fill="#FFFFFF" />
                    <rect x="59" y="49.8" width="22" height="8.4" rx="1.4" fill="#FFFFFF" />
                  </motion.g>
                </motion.g>

                {/* 1B: Royal Blue Caring Hand rises with gentle cradling tilt */}
                <motion.g
                  initial={{ y: 32, rotate: -6, opacity: 0 }}
                  animate={{ y: 0, rotate: 0, opacity: 1 }}
                  transition={{ duration: 0.85, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                  style={{ transformOrigin: "70px 110px" }}
                >
                  <path
                    d="M32 108.5C35.5 100.5 43.2 91.5 52.8 91.5C58.8 91.5 64.2 95.8 72.5 96.2C78.2 96.5 83.2 94.8 87.6 92.2C91.2 90 95.4 85.2 99.2 83.4C101.4 82.4 103.5 83.9 102.6 86.2C101.2 89.6 97.6 93.8 94.2 96.8C99.5 93.5 104.8 87.8 108.2 85.4C110.3 83.9 112.6 85.6 111.3 88.1C109 92.6 103.2 98.4 98.5 101.8C103.2 99.2 108.4 94.4 111.4 92.2C113.2 90.9 115.2 92.5 113.8 94.8C110.8 99.8 103.5 106.4 97.2 109.6C88.5 114.1 76.4 115.8 64.2 115.2C56.4 114.8 49.2 116.8 42.5 122.4C40.4 124.2 37.8 123.5 36.2 121.2L32.2 115.2C30.8 113.1 30.8 111.2 32 108.5Z"
                    fill="#0072BC"
                  />
                  <path
                    d="M57 104.5C64.5 104.5 74.5 103.2 83.5 99.2"
                    stroke="#EFF7FC"
                    strokeWidth="2.1"
                    strokeLinecap="round"
                    opacity="0.85"
                  />
                </motion.g>
              </svg>
            </motion.div>

            {/* 3: Kinetic Letter-by-Letter Reveal for MEGHANA HOSPITAL */}
            <motion.div
              initial={{ width: 0, opacity: 0, marginLeft: 0 }}
              animate={
                isMovedLeft
                  ? { width: "auto", opacity: 1, marginLeft: 20 }
                  : { width: 0, opacity: 0, marginLeft: 0 }
              }
              transition={{ type: "spring", stiffness: 120, damping: 20 }}
              className="flex flex-col justify-center overflow-hidden min-w-0"
            >
              {/* MEGHANA — staggered letter rise */}
              <div className="flex items-center overflow-hidden">
                {MEGHANA_LETTERS.map((char, idx) => (
                  <motion.span
                    key={`m-${idx}`}
                    initial={{ y: 28, opacity: 0 }}
                    animate={showText ? { y: 0, opacity: 1 } : { y: 28, opacity: 0 }}
                    transition={{
                      duration: 0.45,
                      delay: idx * 0.045,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="inline-block text-2xl sm:text-5xl font-black tracking-tight text-[#C82032] leading-none"
                  >
                    {char}
                  </motion.span>
                ))}
              </div>

              {/* HOSPITAL — staggered slide & tracking */}
              <div className="flex items-center overflow-hidden mt-1.5">
                {HOSPITAL_LETTERS.map((char, idx) => (
                  <motion.span
                    key={`h-${idx}`}
                    initial={{ y: 20, opacity: 0 }}
                    animate={showText ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
                    transition={{
                      duration: 0.45,
                      delay: 0.22 + idx * 0.04,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="inline-block text-lg sm:text-3xl font-extrabold tracking-[0.18em] text-[#0072BC] leading-none"
                  >
                    {char}
                  </motion.span>
                ))}
              </div>

              {/* Accent Divider Line */}
              <motion.div
                initial={{ scaleX: 0, opacity: 0 }}
                animate={showText ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }}
                transition={{ duration: 0.55, delay: 0.48, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: "left" }}
                className="h-[2px] w-full bg-gradient-to-r from-[#C82032] via-[#0072BC] to-transparent mt-2.5 rounded-full"
              />

              {/* Tagline */}
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={showText ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }}
                transition={{ duration: 0.45, delay: 0.58 }}
                className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.14em] sm:tracking-[0.2em] text-slate-500 mt-2 whitespace-nowrap"
              >
                Compassionate Multi-Specialty Care
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
