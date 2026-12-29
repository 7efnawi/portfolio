import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { Project, safeAssetUrl } from "@/lib/portfolio-data";

const FRAME_COLORS = [
  "#E3E5E7",
  "#212428",
  "#D4D2CF",
  "#1C1D20",
  "#E9EAEB",
  "#D6D7DC",
];

interface WorkPreviewModalProps {
  projects: Project[];
  activeIndex: number | null;
}

/**
 * Cursor-following stacked thumbnail preview modal + circular "View" badge for desktop work lists.
 */
export const WorkPreviewModal = ({
  projects,
  activeIndex,
}: WorkPreviewModalProps) => {
  const [isDesktopPointer, setIsDesktopPointer] = useState(false);

  const rawX = useMotionValue(-300);
  const rawY = useMotionValue(-300);

  const modalX = useSpring(rawX, { stiffness: 180, damping: 24, mass: 0.4 });
  const modalY = useSpring(rawY, { stiffness: 180, damping: 24, mass: 0.4 });

  const cursorX = useSpring(rawX, { stiffness: 320, damping: 28, mass: 0.25 });
  const cursorY = useSpring(rawY, { stiffness: 320, damping: 28, mass: 0.25 });

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px) and (pointer: fine)");
    const update = () => setIsDesktopPointer(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!isDesktopPointer) return;
    const handleMouseMove = (e: MouseEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
    };
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [isDesktopPointer, rawX, rawY]);

  if (!isDesktopPointer) return null;

  const isOpen = activeIndex !== null;
  const safeIndex = activeIndex ?? 0;

  return (
    <>
      {/* Floating Thumbnail Window */}
      <motion.div
        aria-hidden="true"
        style={{
          left: modalX,
          top: modalY,
          x: "-50%",
          y: "-50%",
        }}
        initial={false}
        animate={{
          scale: isOpen ? 1 : 0,
          opacity: isOpen ? 1 : 0,
        }}
        transition={{ duration: 0.35, ease: [0.34, 1.15, 0.64, 1] }}
        className="pointer-events-none fixed z-40 w-[380px] h-[310px] overflow-hidden bg-[#1C1D20] shadow-2xl"
      >
        <div
          className="w-full h-full transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)]"
          style={{ transform: `translateY(-${safeIndex * 100}%)` }}
        >
          {projects.map((project, idx) => (
            <div
              key={project.title}
              style={{ backgroundColor: FRAME_COLORS[idx % FRAME_COLORS.length] }}
              className="w-full h-full flex items-center justify-center p-7 shrink-0"
            >
              <img
                src={safeAssetUrl(project.image)}
                alt={project.title}
                loading="lazy"
                className="w-full h-full object-cover shadow-md"
              />
            </div>
          ))}
        </div>
      </motion.div>

      {/* Circular Blue "View" Cursor Label */}
      <motion.div
        aria-hidden="true"
        style={{
          left: cursorX,
          top: cursorY,
          x: "-50%",
          y: "-50%",
        }}
        initial={false}
        animate={{
          scale: isOpen ? 1 : 0,
          opacity: isOpen ? 1 : 0,
        }}
        transition={{ duration: 0.3, ease: [0.34, 1.15, 0.64, 1] }}
        className="pointer-events-none fixed z-50 w-20 h-20 rounded-full bg-[#455CE9] text-white text-sm font-medium flex items-center justify-center shadow-lg"
      >
        View
      </motion.div>
    </>
  );
};
