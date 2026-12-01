import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

function CursorGlow() {
  const [mounted, setMounted] = useState(false);
  const [active, setActive] = useState(false);
  const [visible, setVisible] = useState(false);
  const reduceMotion = usePrefersReducedMotion();
  const x = useMotionValue(-400);
  const y = useMotionValue(-400);
  const smoothX = useSpring(x, { stiffness: 90, damping: 24, mass: 0.7 });
  const smoothY = useSpring(y, { stiffness: 90, damping: 24, mass: 0.7 });

  useEffect(() => {
    setMounted(true);
    if (reduceMotion || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    document.documentElement.classList.add("has-custom-cursor");
    const move = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      x.set(event.clientX);
      y.set(event.clientY);
      setVisible(true);
      const target = event.target as Element | null;
      setActive(!!target?.closest?.('a, button, [role="button"], summary, label[for], select'));
    };
    const leave = () => setVisible(false);
    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
      document.documentElement.classList.remove("has-custom-cursor");
    };
  }, [reduceMotion, x, y]);

  if (!mounted || reduceMotion) return null;
  return (
    <>
      <motion.div aria-hidden className="cursor-glow" style={{ x: smoothX, y: smoothY }} />
      <motion.div aria-hidden className="cursor-dot" data-active={active} data-visible={visible} style={{ x, y }}>
        <span className="cursor-dot-inner">
          <ArrowUpRight className="cursor-dot-arrow" />
        </span>
      </motion.div>
    </>
  );
}

/** Fixed brand mesh, static grain and a desktop-only cursor aura. */
export function Atmosphere() {
  return (
    <>
      <div className="atmosphere" aria-hidden>
        <div className="mesh-orb mesh-orb-a" />
        <div className="mesh-orb mesh-orb-b" />
        <div className="mesh-orb mesh-orb-c" />
        <div className="mesh-orb mesh-orb-d" />
        <div className="mesh-orb mesh-orb-e" />
        <div className="atmosphere-noise" />
      </div>
      <CursorGlow />
    </>
  );
}
