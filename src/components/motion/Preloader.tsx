import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const GREETINGS = [
  "Hello",
  "أهلاً",
  "Bonjour",
  "Hola",
  "Ciao",
  "Hallo",
  "Welcome",
];

const SESSION_KEY = "ym_preloader_seen";

export const Preloader = () => {
  const [visible, setVisible] = useState(false);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    try {
      if (sessionStorage.getItem(SESSION_KEY) === "1") return;
    } catch {
      return;
    }

    setVisible(true);
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  useEffect(() => {
    if (!visible) return;

    const delay = index === 0 ? 680 : index === GREETINGS.length - 1 ? 300 : 145;
    const timer = window.setTimeout(() => {
      if (index < GREETINGS.length - 1) {
        setIndex((i) => i + 1);
      } else {
        try {
          sessionStorage.setItem(SESSION_KEY, "1");
        } catch {
          // ignore storage errors
        }
        setVisible(false);
        document.body.style.overflow = "";
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [visible, index]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          initial={{ y: "0%" }}
          exit={{
            y: "-100%",
            transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#141517] text-white"
        >
          <motion.p
            key={index}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.16 }}
            className="flex items-center gap-3 text-4xl sm:text-5xl md:text-6xl font-normal tracking-[-0.02em]"
          >
            <span className="inline-block w-2.5 h-2.5 rounded-full bg-white" />
            <span>{GREETINGS[index]}</span>
          </motion.p>

          {/* Curved bottom skirt on exit */}
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute top-[calc(100%-2px)] left-0 w-full h-[14vh] fill-[#141517]"
            viewBox="0 0 1440 120"
            preserveAspectRatio="none"
          >
            <motion.path
              initial={{ d: "M0,0 L1440,0 L1440,30 Q720,120 0,30 Z" }}
              exit={{
                d: "M0,0 L1440,0 L1440,0 Q720,0 0,0 Z",
                transition: { duration: 0.75, ease: [0.76, 0, 0.24, 1] },
              }}
            />
          </svg>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
