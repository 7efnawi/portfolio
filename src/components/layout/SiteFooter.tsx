import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { portfolioData, safeAssetUrl } from "@/lib/portfolio-data";
import { RoundedButton } from "@/components/motion/RoundedButton";
import { Magnetic } from "@/components/motion/Magnetic";
import { ArrowDownLeft, ArrowUpRight } from "lucide-react";

interface SiteFooterProps {
  compact?: boolean;
}

function useLocalTime(timezone: string) {
  const formatNow = () => {
    try {
      return new Intl.DateTimeFormat("en-US", {
        timeZone: timezone,
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
        timeZoneName: "short",
      }).format(new Date());
    } catch {
      return new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      });
    }
  };

  const [time, setTime] = useState(formatNow);

  useEffect(() => {
    const id = window.setInterval(() => setTime(formatNow()), 15000);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timezone]);

  return time;
}

export const SiteFooter = ({ compact = false }: SiteFooterProps) => {
  const footerRef = useRef<HTMLElement>(null);
  const localTime = useLocalTime(portfolioData.editorial.timezone);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ["start end", "end end"],
  });

  const buttonX = useTransform(scrollYProgress, [0, 1], [-30, 0]);
  const arrowRotate = useTransform(scrollYProgress, [0, 1], [15, 0]);

  const emailInfo = portfolioData.contact.contactInfo.find(
    (c) => c.title.toLowerCase() === "email"
  );
  const phoneInfo = portfolioData.contact.contactInfo.find(
    (c) => c.title.toLowerCase() === "phone"
  );

  return (
    <footer
      ref={footerRef}
      className="relative bg-[#1C1D20] text-white overflow-x-clip"
    >
      {!compact && (
        <div className="editorial-container pt-[clamp(4.5rem,11vh,8.5rem)] pb-16">
          {/* Headline Row */}
          <div className="flex items-end justify-between gap-6 mb-12 md:mb-16 lg:mb-20">
            <div>
              <div className="flex items-center gap-4 md:gap-6">
                <img
                  src={safeAssetUrl(portfolioData.hero.image)}
                  alt={portfolioData.name}
                  className="w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-full object-cover object-[center_22%] shrink-0"
                />
                <h2 className="text-[clamp(2.4rem,6.2vw,6rem)] font-normal leading-[1.05] tracking-[-0.025em]">
                  Let&apos;s work
                </h2>
              </div>
              <h2 className="text-[clamp(2.4rem,6.2vw,6rem)] font-normal leading-[1.05] tracking-[-0.025em]">
                together
              </h2>
            </div>

            <motion.div
              style={{ rotate: arrowRotate }}
              className="hidden sm:block pb-4 shrink-0"
              aria-hidden="true"
            >
              <ArrowDownLeft className="w-6 h-6 md:w-7 md:h-7 text-white/80 stroke-[1.5]" />
            </motion.div>
          </div>

          {/* Hairline Divider + Overlapping Blue Circular CTA */}
          <div className="relative my-10 md:my-12 lg:my-8 py-6">
            <div className="editorial-stripe-light" />
            <motion.div
              style={isDesktop ? { x: buttonX } : undefined}
              className="absolute right-2 sm:right-[6%] md:right-[8%] lg:right-[14%] top-1/2 -translate-y-1/2 z-10"
            >
              <RoundedButton
                variant="round"
                theme="blue"
                to="/contact"
                label="Contact"
                className="!w-32 !h-32 sm:!w-36 sm:!h-36 md:!w-40 md:!h-40 lg:!w-44 lg:!h-44 !text-sm sm:!text-[0.95rem]"
              >
                Get in touch
              </RoundedButton>
            </motion.div>
          </div>

          {/* Contact Pills Row — ample top padding guarantees zero overlap at 375px & 768px */}
          <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-20 sm:pt-24 md:pt-28 lg:pt-16">
            {emailInfo && (
              <RoundedButton
                variant="pill"
                theme="dark"
                href={emailInfo.link}
              >
                {emailInfo.value}
              </RoundedButton>
            )}
            {phoneInfo && (
              <RoundedButton
                variant="pill"
                theme="dark"
                href={phoneInfo.link}
              >
                {phoneInfo.value}
              </RoundedButton>
            )}
            <RoundedButton
              variant="pill"
              theme="dark"
              href={portfolioData.editorial.resumeUrl}
              external
            >
              <span>See my CV</span>
              <ArrowUpRight className="w-4 h-4" />
            </RoundedButton>
          </div>
        </div>
      )}

      {/* Bottom Info Bar */}
      <div className="px-[clamp(1.25rem,3vw,2.75rem)] py-8 flex flex-col-reverse md:flex-row md:items-end justify-between gap-8 border-t border-white/10">
        <div className="flex flex-wrap items-end gap-8 md:gap-12">
          <div>
            <p className="micro-label text-white mb-2">Version</p>
            <p className="text-sm text-white/95 font-normal">
              {portfolioData.editorial.version}
            </p>
          </div>
          <div>
            <p className="micro-label text-white mb-2">Local Time</p>
            <p className="text-sm text-white/95 font-normal tabular-nums">
              {localTime} ({portfolioData.editorial.timezoneLabel})
            </p>
          </div>
        </div>

        <div>
          <p className="micro-label text-white mb-2">Socials</p>
          <div className="flex flex-wrap gap-x-5 gap-y-1">
            {portfolioData.contact.socialLinks.map((social) => (
              <Magnetic key={social.platform} strength={0.2}>
                <a
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link text-sm text-white/95 font-normal min-h-[44px] py-2 inline-flex items-center"
                >
                  {social.platform}
                </a>
              </Magnetic>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};
