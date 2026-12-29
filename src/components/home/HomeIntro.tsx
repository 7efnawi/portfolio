import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { portfolioData } from "@/lib/portfolio-data";
import { RoundedButton } from "@/components/motion/RoundedButton";

export const HomeIntro = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const buttonY = useTransform(scrollYProgress, [0, 1], [36, -36]);
  const { introHeadline, introSubtext } = portfolioData.editorial;
  const words = introHeadline.split(" ");

  return (
    <section
      ref={sectionRef}
      className="relative bg-white text-[#1C1D20] py-[clamp(4.5rem,13vh,9.5rem)]"
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Editorial Statement */}
          <div className="lg:col-span-8">
            <h2 className="text-[clamp(1.5rem,2.45vw,2.45rem)] leading-[1.38] font-normal tracking-[-0.02em] text-[#1C1D20]">
              {words.map((word, idx) => (
                <span
                  key={`${word}-${idx}`}
                  className="inline-block overflow-hidden align-bottom mr-[0.26em]"
                >
                  <motion.span
                    className="inline-block"
                    initial={{ y: "100%", opacity: 0 }}
                    whileInView={{ y: "0%", opacity: 1 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.65,
                      delay: Math.min(idx * 0.025, 0.45),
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
          <div className="lg:col-span-4 flex flex-col justify-between gap-12 lg:pl-6">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: 0.15, ease: [0.76, 0, 0.24, 1] }}
              className="max-w-[19rem] text-[0.95rem] leading-[1.68] text-[#1C1D20]/80"
            >
              {introSubtext}
            </motion.p>

            <motion.div
              style={{ y: buttonY }}
              className="self-start lg:self-auto lg:mt-4"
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
