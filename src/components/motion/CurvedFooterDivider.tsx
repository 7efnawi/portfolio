import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

interface CurvedFooterDividerProps {
  bgColor?: string;
  footerBgColor?: string;
}

/**
 * Scroll-linked edge-to-edge SVG dome transitioning seamlessly into the dark footer
 * with zero corner gaps across all screen widths (320px to 4K+).
 */
export const CurvedFooterDivider = ({
  bgColor = "#FFFFFF",
  footerBgColor = "#1C1D20",
}: CurvedFooterDividerProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const height = useTransform(scrollYProgress, [0, 0.9], [84, 0]);

  return (
    <div
      ref={containerRef}
      style={{ backgroundColor: footerBgColor }}
      className="relative -mt-px w-full overflow-hidden z-10 pointer-events-none leading-none"
      aria-hidden="true"
    >
      <motion.div style={{ height }} className="relative w-full">
        <svg
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="block w-full h-full"
        >
          <path
            d="M0,0 L1440,0 L1440,10 Q720,120 0,10 Z"
            fill={bgColor}
          />
        </svg>
      </motion.div>
    </div>
  );
};
