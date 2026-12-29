import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { portfolioData } from "@/lib/portfolio-data";
import { getDrawerNavRoutes } from "@/lib/sections";
import { Magnetic } from "@/components/motion/Magnetic";
import {
  TransitionLink,
  usePageTransition,
} from "@/components/motion/TransitionContext";
import { ArrowUpRight } from "lucide-react";

const SVG_CURVE_INITIAL = "M100 0 L100 1000 Q-100 500 100 0";
const SVG_CURVE_ENTER = "M100 0 L100 1000 Q100 500 100 0";

export const FloatingMenu = () => {
  const { isMenuOpen, setMenuOpen, toggleMenu } = usePageTransition();
  const location = useLocation();
  const [showButton, setShowButton] = useState(false);
  const [hoveredPath, setHoveredPath] = useState<string | null>(null);
  const navRoutes = getDrawerNavRoutes();

  useEffect(() => {
    const onScroll = () => {
      setShowButton(window.scrollY > 140);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, setMenuOpen]);

  useEffect(() => {
    if (!isMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isMenuOpen, setMenuOpen]);

  const isRouteActive = (path: string) => {
    if (path === "/work") {
      return location.pathname === "/work" || location.pathname.startsWith("/work/");
    }
    return location.pathname === path;
  };

  return (
    <>
      {/* Floating Circular Hamburger Button */}
      <motion.div
        initial={false}
        animate={{
          scale: showButton || isMenuOpen ? 1 : 0,
          opacity: showButton || isMenuOpen ? 1 : 0,
        }}
        transition={{ duration: 0.35, ease: [0.7, 0, 0.3, 1] }}
        className={`fixed top-4 right-4 md:top-7 md:right-7 z-50 ${
          showButton || isMenuOpen ? "pointer-events-auto" : "pointer-events-none"
        }`}
      >
        <Magnetic strength={0.3}>
          <button
            type="button"
            onClick={toggleMenu}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            className={`group relative w-14 h-14 md:w-[70px] md:h-[70px] rounded-full flex items-center justify-center overflow-hidden border transition-colors duration-300 ${
              isMenuOpen
                ? "bg-[#455CE9] border-[#455CE9]"
                : "bg-[#1C1D20] border-white/15 hover:bg-[#455CE9] hover:border-[#455CE9]"
            }`}
          >
            <div className="relative w-6 h-3 flex flex-col justify-between items-center">
              <span
                className={`block w-6 h-[1.5px] bg-white transition-transform duration-300 ease-[cubic-bezier(0.7,0,0.3,1)] origin-center ${
                  isMenuOpen ? "translate-y-[5px] rotate-45" : ""
                }`}
              />
              <span
                className={`block w-6 h-[1.5px] bg-white transition-transform duration-300 ease-[cubic-bezier(0.7,0,0.3,1)] origin-center ${
                  isMenuOpen ? "-translate-y-[5.5px] -rotate-45" : ""
                }`}
              />
            </div>
          </button>
        </Magnetic>
      </motion.div>

      {/* Slide-out Curved Drawer & Backdrop */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.div
              key="menu-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 z-40 bg-black/40 backdrop-blur-[2px]"
              aria-hidden="true"
            />

            <motion.aside
              key="menu-drawer"
              initial={{ x: "calc(100% + 100px)" }}
              animate={{
                x: "0%",
                transition: { duration: 0.72, ease: [0.76, 0, 0.24, 1] },
              }}
              exit={{
                x: "calc(100% + 100px)",
                transition: { duration: 0.58, ease: [0.76, 0, 0.24, 1] },
              }}
              aria-label="Site navigation drawer"
              className="fixed top-0 right-0 z-40 h-[100dvh] w-full sm:w-[460px] md:w-[540px] bg-[#1C1D20] text-white flex flex-col justify-between px-10 sm:px-14 pt-28 pb-12"
            >
              {/* Morphing SVG Curved Left Edge */}
              <svg
                aria-hidden="true"
                viewBox="0 0 100 1000"
                preserveAspectRatio="none"
                className="pointer-events-none hidden sm:block absolute top-0 -left-[99px] w-[100px] h-full fill-[#1C1D20]"
              >
                <motion.path
                  initial={{ d: SVG_CURVE_INITIAL }}
                  animate={{
                    d: SVG_CURVE_ENTER,
                    transition: { duration: 0.85, ease: [0.76, 0, 0.24, 1] },
                  }}
                  exit={{
                    d: SVG_CURVE_INITIAL,
                    transition: { duration: 0.6, ease: [0.76, 0, 0.24, 1] },
                  }}
                />
              </svg>

              {/* Main Navigation Links */}
              <div>
                <p className="micro-label text-white mb-5">Navigation</p>
                <div className="editorial-stripe-light mb-8" />

                <nav
                  className="flex flex-col gap-3"
                  onMouseLeave={() => setHoveredPath(null)}
                >
                  {navRoutes.map((route, i) => {
                    const active = isRouteActive(route.path);
                    const showDot = hoveredPath
                      ? hoveredPath === route.path
                      : active;

                    return (
                      <motion.div
                        key={route.id}
                        initial={{ x: 60, opacity: 0 }}
                        animate={{
                          x: 0,
                          opacity: 1,
                          transition: {
                            duration: 0.55,
                            delay: 0.08 + i * 0.06,
                            ease: [0.76, 0, 0.24, 1],
                          },
                        }}
                      >
                        <TransitionLink
                          to={route.path}
                          label={route.label}
                          onMouseEnter={() => setHoveredPath(route.path)}
                          className="group relative inline-flex items-center text-[clamp(2.25rem,4.5vw,3.5rem)] leading-[1.18] tracking-[-0.02em] font-normal py-1"
                        >
                          <span
                            aria-hidden="true"
                            className={`absolute -left-6 w-2.5 h-2.5 rounded-full bg-white transition-transform duration-300 ease-[cubic-bezier(0.7,0,0.3,1)] ${
                              showDot ? "scale-100" : "scale-0"
                            }`}
                          />
                          <span className="transition-opacity duration-300 group-hover:opacity-70">
                            {route.label}
                          </span>
                        </TransitionLink>
                      </motion.div>
                    );
                  })}
                </nav>

                <a
                  href={portfolioData.editorial.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex items-center gap-1.5 text-sm text-white/65 hover:text-white transition-colors"
                >
                  <span>Download CV</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>

              {/* Bottom Socials */}
              <div>
                <p className="micro-label text-white mb-4">Socials</p>
                <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
                  {portfolioData.contact.socialLinks.map((social) => (
                    <a
                      key={social.platform}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="editorial-link text-white/90 hover:text-white"
                    >
                      {social.platform}
                    </a>
                  ))}
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
};
