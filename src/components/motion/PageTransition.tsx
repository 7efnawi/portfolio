import { motion, AnimatePresence } from "framer-motion";
import { usePageTransition } from "./TransitionContext";

/**
 * Full-screen curved curtain transition triggered during internal route navigation.
 */
export const PageTransition = () => {
  const { transitionState, transitionLabel } = usePageTransition();
  const active = transitionState !== "idle";

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          key="page-transition"
          initial={{ y: "100%" }}
          animate={
            transitionState === "entering"
              ? { y: "0%" }
              : { y: "-100%" }
          }
          exit={{ y: "-100%" }}
          transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-[#141517] text-white pointer-events-none"
        >
          {/* Top curve */}
          <svg
            aria-hidden="true"
            className="absolute bottom-[calc(100%-2px)] left-0 w-full h-[10vh] fill-[#141517]"
            viewBox="0 0 1440 120"
            preserveAspectRatio="none"
          >
            <path d="M0,120 L1440,120 L1440,90 Q720,0 0,90 Z" />
          </svg>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.24, delay: 0.12 }}
            className="flex items-center gap-3 text-3xl sm:text-4xl md:text-5xl font-normal tracking-[-0.02em] px-6 text-center"
          >
            <span className="inline-block w-2.5 h-2.5 rounded-full bg-white shrink-0" />
            <span>{transitionLabel}</span>
          </motion.p>

          {/* Bottom curve */}
          <svg
            aria-hidden="true"
            className="absolute top-[calc(100%-2px)] left-0 w-full h-[10vh] fill-[#141517]"
            viewBox="0 0 1440 120"
            preserveAspectRatio="none"
          >
            <path d="M0,0 L1440,0 L1440,30 Q720,120 0,30 Z" />
          </svg>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
