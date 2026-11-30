import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

function CursorGlow() {
  const [mounted, setMounted] = useState(false);
  const reduceMotion = usePrefersReducedMotion();
  const x = useMotionValue(-400);
  const y = useMotionValue(-400);
  const smoothX = useSpring(x, { stiffness: 90, damping: 24, mass: 0.7 });
  const smoothY = useSpring(y, { stiffness: 90, damping: 24, mass: 0.7 });

  useEffect(() => {
    setMounted(true);
    if (reduceMotion) return;
    const move = (event: PointerEvent) => {
      x.set(event.clientX);
      y.set(event.clientY);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [reduceMotion, x, y]);

  if (!mounted || reduceMotion) return null;
  return <motion.div aria-hidden className="cursor-glow" style={{ x: smoothX, y: smoothY }} />;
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
