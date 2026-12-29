import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

interface CurvedFooterDividerProps {
  bgColor?: string;
  footerBgColor?: string;
}

/**
 * Scroll-linked convex dome transitioning smoothly from a light section into the dark footer.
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

  const height = useTransform(scrollYProgress, [0, 0.9], [96, 0]);

  return (
    <div
      ref={containerRef}
      style={{ backgroundColor: footerBgColor }}
      className="relative w-full overflow-x-clip z-10 pointer-events-none"
      aria-hidden="true"
    >
      <motion.div
        style={{ height }}
        className="relative w-full overflow-hidden"
      >
        <div
          style={{
            backgroundColor: bgColor,
            boxShadow: "0 60px 50px rgba(0, 0, 0, 0.55)",
          }}
          className="absolute -left-[15%] w-[130%] h-[850%] bottom-0 rounded-b-[50%]"
        />
      </motion.div>
    </div>
  );
};
