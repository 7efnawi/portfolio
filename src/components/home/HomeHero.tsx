import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useVelocity,
  useSpring,
  useMotionValue,
  useAnimationFrame,
} from "framer-motion";
import { portfolioData, safeAssetUrl } from "@/lib/portfolio-data";
import { WireframeGlobe } from "@/components/motion/WireframeGlobe";
import { ArrowDownRight } from "lucide-react";

export const HomeHero = () => {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollY, scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const portraitY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const roleY = useTransform(scrollYProgress, [0, 1], ["0%", "-14%"]);

  // Scroll-velocity-reactive horizontal marquee for giant hero name
  const baseX = useMotionValue(0);
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 400,
  });
  const velocityFactor = useTransform(smoothVelocity, [0, 1200], [0, 3.5], {
    clamp: false,
  });
  const directionRef = useRef(-1);

  useAnimationFrame((_, delta) => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    let moveBy = directionRef.current * 0.0085 * (delta / 16.67);
    const v = velocityFactor.get();
    if (v < 0) directionRef.current = 1;
    else if (v > 0) directionRef.current = -1;

    moveBy += directionRef.current * moveBy * Math.min(Math.abs(v), 4);
    let next = baseX.get() + moveBy;
    if (next <= -50) next += 50;
    if (next > 0) next -= 50;
    baseX.set(next);
  });

  const marqueeX = useTransform(baseX, (v) => `${v}%`);
  const { locationLine1, locationLine2, roleLine1, roleLine2 } =
    portfolioData.editorial;
  const fullName = portfolioData.hero.name;

  return (
    <section
      ref={heroRef}
      className="relative w-full min-h-[100svh] lg:min-h-[104vh] max-h-[1150px] bg-[#999D9E] text-white overflow-hidden flex flex-col justify-end"
    >
      {/* Centered Studio Cutout Portrait seamlessly matched to #999D9E */}
      <motion.div
        style={{ y: portraitY }}
        className="pointer-events-none absolute inset-0 flex items-end justify-center z-0"
      >
        <div className="relative h-[70%] sm:h-[78%] md:h-[82%] lg:h-[90%] xl:h-[98%] aspect-[3/4] max-w-[92vw] md:max-w-[62vw] lg:max-w-[48vw] xl:max-w-[54vw]">
          <img
            src={safeAssetUrl(
              portfolioData.editorial.heroCutoutImage || portfolioData.hero.image
            )}
            alt={fullName}
            loading="eager"
            className="w-full h-full object-contain object-bottom"
            style={{
              maskImage:
                "linear-gradient(to right, transparent 0%, black 6%, black 94%, transparent 100%)",
              WebkitMaskImage:
                "linear-gradient(to right, transparent 0%, black 6%, black 94%, transparent 100%)",
            }}
          />
          {/* Subtle bottom fade for crisp white marquee legibility */}
          <div
            className="absolute inset-x-0 bottom-0 h-[30%]"
            style={{
              background:
                "linear-gradient(to top, rgba(153,157,158,0.68) 0%, rgba(153,157,158,0) 100%)",
            }}
          />
        </div>
      </motion.div>

      {/* Left Location Pill Hanger (Laptop / Desktop lg+ only to avoid tablet shoulder overlap) */}
      <motion.div
        initial={{ x: -120, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.9, delay: 0.25, ease: [0.76, 0, 0.24, 1] }}
        className="hidden lg:flex items-center gap-6 absolute left-0 top-[44%] -translate-y-1/2 z-20 bg-[#1C1D20] text-white rounded-r-full pl-8 xl:pl-10 pr-3.5 py-3.5 shadow-xl"
      >
        <div className="text-[0.9rem] leading-[1.3] font-normal">
          <p className="text-white/95">{locationLine1}</p>
          <p className="text-white font-medium">{locationLine2}</p>
        </div>
        <div className="w-[62px] h-[62px] rounded-full bg-[#999D9E] flex items-center justify-center shrink-0">
          <WireframeGlobe size={34} strokeColor="#FFFFFF" />
        </div>
      </motion.div>

      {/* Right Role Title + Diagonal Arrow */}
      <motion.div
        style={{ y: roleY }}
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.85, delay: 0.35, ease: [0.76, 0, 0.24, 1] }}
        className="absolute left-5 top-[15%] md:left-auto md:right-[var(--container-padding)] md:top-[16%] lg:top-[44%] lg:-translate-y-1/2 z-20 max-w-xs"
      >
        <ArrowDownRight
          aria-hidden="true"
          className="w-6 h-6 md:w-7 md:h-7 text-white mb-4 md:mb-6 lg:mb-10 stroke-[1.5]"
        />
        <p className="text-[1.45rem] sm:text-[1.65rem] md:text-[1.85rem] lg:text-[2.15rem] leading-[1.28] font-normal tracking-[-0.015em] drop-shadow-sm">
          {roleLine1}
          <br />
          {roleLine2}
        </p>
        <p className="lg:hidden mt-3 inline-flex items-center gap-2 text-xs uppercase tracking-[0.08em] text-white/95 bg-[#1C1D20]/85 px-3 py-1.5 rounded-full">
          <WireframeGlobe size={14} strokeColor="#FFFFFF" />
          <span>{locationLine2}</span>
        </p>
      </motion.div>

      {/* Bottom Giant Scroll-Velocity Marquee Name */}
      <div className="relative z-20 w-full overflow-hidden pb-[5vh] md:pb-[4.5vh] select-none">
        <motion.div
          style={{ x: marqueeX }}
          className="flex w-max whitespace-nowrap will-change-transform"
        >
          {[0, 1, 2, 3].map((copy) => (
            <h1
              key={copy}
              aria-hidden={copy > 0 ? "true" : undefined}
              className="text-[clamp(3.5rem,12.8vw,13rem)] leading-[0.95] font-normal tracking-[-0.025em] text-white pr-[0.28em]"
              style={{ textShadow: "0 4px 28px rgba(28,29,32,0.16)" }}
            >
              {fullName} —
            </h1>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
