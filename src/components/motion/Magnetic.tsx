import React, { useRef, useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

interface MagneticProps {
  children: React.ReactNode;
  strength?: number;
  className?: string;
}

/**
 * Pulls its child slightly toward the cursor on fine-pointer desktop devices.
 * Automatically disables on touch devices or when reduced motion is preferred.
 */
export const Magnetic = ({
  children,
  strength = 0.32,
  className = "",
}: MagneticProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const x = useSpring(rawX, { stiffness: 200, damping: 16, mass: 0.12 });
  const y = useSpring(rawY, { stiffness: 200, damping: 16, mass: 0.12 });

  useEffect(() => {
    const mqPointer = window.matchMedia("(pointer: fine)");
    const mqMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setEnabled(mqPointer.matches && !mqMotion.matches);
    update();
    mqPointer.addEventListener("change", update);
    mqMotion.addEventListener("change", update);
    return () => {
      mqPointer.removeEventListener("change", update);
      mqMotion.removeEventListener("change", update);
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!enabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const middleX = e.clientX - (rect.left + rect.width / 2);
    const middleY = e.clientY - (rect.top + rect.height / 2);
    rawX.set(middleX * strength);
    rawY.set(middleY * strength);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={enabled ? { x, y } : undefined}
      className={`inline-flex items-center justify-center ${className}`}
    >
      {children}
    </motion.div>
  );
};
