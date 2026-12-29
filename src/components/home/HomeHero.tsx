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

  const portraitY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const roleY = useTransform(scrollYProgress, [0, 1], ["0%", "-18%"]);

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
      className="relative w-full min-h-[100svh] lg:min-h-[108vh] bg-[#999D9E] text-white overflow-hidden flex flex-col justify-end"
    >
      {/* Centered Editorial Portrait blended into #999D9E canvas */}
      <motion.div
        style={{ y: portraitY }}
        className="pointer-events-none absolute inset-0 flex items-end justify-center z-0"
      >
        <div className="relative h-[88%] sm:h-[94%] md:h-[98%] aspect-[3/4] max-w-[100vw]">
          <img
            src={safeAssetUrl(portfolioData.hero.image)}
            alt={fullName}
            loading="eager"
            className="w-full h-full object-cover object-top"
            style={{
              filter: "saturate(0.72) contrast(1.03) brightness(0.95)",
              maskImage:
                "linear-gradient(to right, transparent 0%, black 16%, black 84%, transparent 100%)",
              WebkitMaskImage:
                "linear-gradient(to right, transparent 0%, black 16%, black 84%, transparent 100%)",
            }}
          />
          {/* Subtle top/bottom fade into hero background for readability */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to bottom, rgba(153,157,158,0.45) 0%, rgba(153,157,158,0) 18%, rgba(153,157,158,0) 62%, rgba(153,157,158,0.58) 100%)",
            }}
          />
        </div>
      </motion.div>

      {/* Left Location Pill Hanger (Desktop / Tablet) */}
      <motion.div
        initial={{ x: -120, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.9, delay: 0.25, ease: [0.76, 0, 0.24, 1] }}
        className="hidden md:flex items-center gap-6 absolute left-0 top-[44%] -translate-y-1/2 z-20 bg-[#1C1D20] text-white rounded-r-full pl-8 lg:pl-10 pr-3.5 py-3.5 shadow-xl"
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
        className="absolute left-6 sm:left-auto sm:right-[var(--container-padding)] top-[22%] sm:top-[38%] md:top-[44%] -translate-y-1/2 z-20 max-w-xs"
      >
        <ArrowDownRight
          aria-hidden="true"
          className="w-6 h-6 md:w-7 md:h-7 text-white mb-6 md:mb-10 stroke-[1.5]"
        />
        <p className="text-[1.45rem] sm:text-[1.7rem] lg:text-[2.15rem] leading-[1.28] font-normal tracking-[-0.015em] drop-shadow-sm">
          {roleLine1}
          <br />
          {roleLine2}
        </p>
        <p className="md:hidden mt-3 inline-flex items-center gap-2 text-xs uppercase tracking-[0.08em] text-white/90 bg-[#1C1D20]/80 px-3 py-1.5 rounded-full">
          <WireframeGlobe size={14} strokeColor="#FFFFFF" />
          <span>{locationLine2}</span>
        </p>
      </motion.div>

      {/* Bottom Giant Scroll-Velocity Marquee Name */}
      <div className="relative z-20 w-full overflow-hidden pb-[6vh] md:pb-[5vh] select-none">
        <motion.div
          style={{ x: marqueeX }}
          className="flex w-max whitespace-nowrap will-change-transform"
        >
          {[0, 1, 2, 3].map((copy) => (
            <h1
              key={copy}
              aria-hidden={copy > 0 ? "true" : undefined}
              className="text-[clamp(4.2rem,14.2vw,13.5rem)] leading-[0.95] font-normal tracking-[-0.025em] text-white pr-[0.28em]"
              style={{ textShadow: "0 2px 24px rgba(0,0,0,0.08)" }}
            >
              {fullName} —
            </h1>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
