import { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { portfolioData } from "@/lib/portfolio-data";
import { RoundedButton } from "@/components/motion/RoundedButton";

export const HomeIntro = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const isInView = useInView(headingRef, { once: true, amount: 0.15 });
  const [prefersReduced, setPrefersReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReduced(mq.matches);
    const handler = (e: MediaQueryListEvent) => setPrefersReduced(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const buttonY = useTransform(scrollYProgress, [0, 1], [18, -18]);
  const { introHeadline, introSubtext } = portfolioData.editorial;
  const words = introHeadline.split(" ");
  const showWords = prefersReduced || isInView;

  return (
    <section
      ref={sectionRef}
      className="relative bg-white text-[#1C1D20] py-[clamp(4rem,11vh,9rem)]"
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left Editorial Statement */}
          <div className="lg:col-span-8">
            <h2
              ref={headingRef}
              className="text-[clamp(1.45rem,2.4vw,2.4rem)] leading-[1.38] font-normal tracking-[-0.02em] text-[#1C1D20]"
            >
              {words.map((word, idx) => (
                <span
                  key={`${word}-${idx}`}
                  className="inline-block overflow-hidden align-bottom mr-[0.26em] pb-[0.14em] -mb-[0.14em]"
                >
                  <motion.span
                    className="inline-block"
                    initial={prefersReduced ? false : { y: "100%", opacity: 0 }}
                    animate={
                      showWords
                        ? { y: "0%", opacity: 1 }
                        : { y: "100%", opacity: 0 }
                    }
                    transition={{
                      duration: 0.6,
                      delay: prefersReduced ? 0 : Math.min(idx * 0.022, 0.36),
                      ease: [0.76, 0, 0.24, 1],
                    }}
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
            </h2>
          </div>

          {/* Right Bio Paragraph + Magnetic Circular CTA */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-8 sm:gap-10 lg:pl-6">
            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              animate={
                showWords ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }
              }
              transition={{
                duration: 0.65,
                delay: prefersReduced ? 0 : 0.14,
                ease: [0.76, 0, 0.24, 1],
              }}
              className="max-w-[20rem] text-[0.95rem] leading-[1.68] text-[#1C1D20]/80"
            >
              {introSubtext}
            </motion.p>

            <motion.div
              style={prefersReduced ? undefined : { y: buttonY }}
              className="self-start lg:self-auto mt-2 lg:mt-6"
            >
              <RoundedButton
                variant="round"
                theme="dark"
                to="/about"
                label="About"
              >
                About me
              </RoundedButton>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
