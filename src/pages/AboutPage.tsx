import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { portfolioData, safeAssetUrl } from "@/lib/portfolio-data";
import { Navbar } from "@/components/layout/Navbar";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { CurvedFooterDivider } from "@/components/motion/CurvedFooterDivider";
import { WireframeGlobe } from "@/components/motion/WireframeGlobe";
import { RoundedButton } from "@/components/motion/RoundedButton";
import { ArrowRight, ArrowUpRight } from "lucide-react";

const AboutPage = () => {
  const [showAllCerts, setShowAllCerts] = useState(false);
  const portraitRef = useRef<HTMLDivElement>(null);
  const globeRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress: portraitScroll } = useScroll({
    target: portraitRef,
    offset: ["start end", "end start"],
  });
  const portraitY = useTransform(portraitScroll, [0, 1], ["-6%", "6%"]);

  const { scrollYProgress: globeScroll } = useScroll({
    target: globeRef,
    offset: ["start end", "end start"],
  });
  const globeRotate = useTransform(globeScroll, [0, 1], [0, 180]);

  const { aboutHeadline, aboutTagline, aboutImage, resumeUrl, services } =
    portfolioData.editorial;
  const certs = portfolioData.education.certifications;
  const visibleCerts = showAllCerts ? certs : certs.slice(0, 6);

  return (
    <div className="min-h-screen bg-white text-[#1C1D20] relative">
      <Navbar theme="light" />

      <main className="pt-[clamp(8rem,18vh,13rem)] pb-[clamp(4rem,10vh,7rem)]">
        <div className="editorial-container">
          {/* Giant Editorial Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
            className="max-w-4xl text-[clamp(2.5rem,5.8vw,5.4rem)] leading-[1.06] font-normal tracking-[-0.025em]"
          >
            {aboutHeadline}
          </motion.h1>

          {/* Signature Divider + Floating Blue Globe Orb */}
          <div
            ref={globeRef}
            className="relative z-20 my-20 sm:my-24 md:my-28 lg:my-32"
          >
            <div className="editorial-stripe" />
            <motion.div
              style={{ rotate: globeRotate }}
              className="absolute right-4 sm:right-[8%] lg:right-[14%] top-1/2 -translate-y-1/2 w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 lg:w-40 lg:h-40 rounded-full bg-[#455CE9] flex items-center justify-center shadow-lg"
            >
              <WireframeGlobe size={46} strokeColor="#FFFFFF" />
            </motion.div>
          </div>

          {/* 2-Column Bio + Parallax Portrait */}
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start mb-[clamp(5rem,12vh,9rem)]">
            <div className="lg:col-span-5 flex flex-col justify-between gap-8 lg:pt-6">
              <div>
                <ArrowRight
                  aria-hidden="true"
                  className="w-5 h-5 text-[#1C1D20]/70 mb-6 stroke-[1.5]"
                />
                <p className="text-[1.05rem] md:text-[1.12rem] leading-[1.7] text-[#1C1D20]/90">
                  {portfolioData.hero.description}
                </p>
              </div>

              <div className="pt-2">
                <RoundedButton
                  variant="pill"
                  theme="light"
                  href={resumeUrl}
                  external
                >
                  <span>See my CV</span>
                  <ArrowUpRight className="w-4 h-4" />
                </RoundedButton>
              </div>

              <p className="text-sm text-[#1C1D20]/50 pt-4">{aboutTagline}</p>
            </div>

            <div
              ref={portraitRef}
              className="lg:col-span-7 aspect-[4/5] max-h-[75vh] lg:max-h-none w-full overflow-hidden bg-[#E9EAEB]"
            >
              <motion.img
                style={{ y: portraitY, scale: 1.12 }}
                src={safeAssetUrl(aboutImage)}
                alt={portfolioData.name}
                loading="eager"
                className="w-full h-full object-cover object-[center_28%] will-change-transform"
              />
            </div>
          </div>

          {/* Services — 3 Numbered Pillars */}
          <section className="mb-[clamp(5rem,12vh,9rem)]">
            <h2 className="text-[clamp(1.75rem,3.2vw,2.75rem)] font-normal tracking-[-0.02em] mb-12 md:mb-16">
              I can help you with ...
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12">
              {services.map((service) => (
                <div key={service.index}>
                  <p className="micro-label text-[#1C1D20] mb-4">
                    {service.index}
                  </p>
                  <div className="editorial-stripe mb-7" />
                  <h3 className="text-xl md:text-2xl font-normal tracking-[-0.015em] mb-4">
                    {service.title}
                  </h3>
                  <p className="text-[0.95rem] leading-[1.68] text-[#1C1D20]/75">
                    {service.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Experience */}
          <section className="mb-[clamp(4.5rem,10vh,7.5rem)]">
            <p className="micro-label text-[#1C1D20] mb-6">Experience</p>
            <div className="divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
              {portfolioData.experience.experienceList.map((exp) => (
                <div
                  key={`${exp.company}-${exp.title}`}
                  className="py-10 grid grid-cols-1 lg:grid-cols-12 gap-8"
                >
                  <div className="lg:col-span-4 space-y-2">
                    <p className="text-sm text-[#1C1D20]/55">{exp.period}</p>
                    <h3 className="text-2xl font-normal tracking-[-0.015em]">
                      {exp.title}
                    </h3>
                    <p className="text-base text-[#1C1D20]/80">{exp.company}</p>
                    <p className="text-sm text-[#1C1D20]/55">{exp.location}</p>
                    {exp.logos && exp.logos.length > 0 && (
                      <div className="flex items-center gap-4 pt-3">
                        {exp.logos.map((logo) => (
                          <img
                            key={logo}
                            src={safeAssetUrl(logo)}
                            alt={exp.company}
                            loading="lazy"
                            className="h-9 w-auto object-contain opacity-85"
                          />
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="lg:col-span-8 space-y-5">
                    <ul className="space-y-3">
                      {exp.achievements.map((item) => (
                        <li
                          key={item}
                          className="text-[0.97rem] leading-[1.68] text-[#1C1D20]/80 flex gap-3"
                        >
                          <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-[#455CE9] shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="flex flex-wrap gap-2 pt-2">
                      {exp.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-3.5 py-1 rounded-full text-xs border border-[var(--color-border)] text-[#1C1D20]/80"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Education */}
          <section className="mb-[clamp(4.5rem,10vh,7.5rem)]">
            <p className="micro-label text-[#1C1D20] mb-6">Education</p>
            <div className="divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
              {portfolioData.education.educationList.map((edu) => (
                <div
                  key={edu.institution}
                  className="py-8 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start"
                >
                  <p className="md:col-span-3 text-sm text-[#1C1D20]/55">
                    {edu.period}
                  </p>
                  <div className="md:col-span-6">
                    <h3 className="text-xl font-normal tracking-[-0.015em]">
                      {edu.degree}
                    </h3>
                    <p className="text-sm text-[#1C1D20]/75 mt-1">
                      {edu.specialization} — {edu.institution}
                    </p>
                    <p className="text-xs text-[#1C1D20]/50 mt-1">
                      {edu.location}
                    </p>
                  </div>
                  <p className="md:col-span-3 md:text-right text-sm text-[#1C1D20]/80">
                    {edu.gpa}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Languages */}
          {portfolioData.editorial.languages &&
            portfolioData.editorial.languages.length > 0 && (
              <section className="mb-[clamp(4.5rem,10vh,7.5rem)]">
                <p className="micro-label text-[#1C1D20] mb-6">Languages</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 border-y border-[var(--color-border)] py-8">
                  {portfolioData.editorial.languages.map((item) => (
                    <div
                      key={item.language}
                      className="flex items-baseline justify-between gap-4"
                    >
                      <span className="text-xl font-normal tracking-[-0.015em]">
                        {item.language}
                      </span>
                      <span className="text-sm text-[#1C1D20]/60">
                        {item.level}
                      </span>
                    </div>
                  ))}
                </div>
              </section>
            )}

          {/* Technical Toolkit */}
          <section className="mb-[clamp(4.5rem,10vh,7.5rem)]">
            <p className="micro-label text-[#1C1D20] mb-6">Technical toolkit</p>
            <div className="flex flex-wrap gap-3 mb-8">
              {portfolioData.skills.hardSkills.map((skill) => (
                <span
                  key={skill.name}
                  className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-[var(--color-border)] bg-white text-sm text-[#1C1D20]"
                >
                  {skill.iconUrl && (
                    <img
                      src={skill.iconUrl}
                      alt=""
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                      className={`h-4 w-auto max-w-[20px] object-contain ${
                        skill.name.toLowerCase() === "github" ? "invert" : ""
                      }`}
                    />
                  )}
                  <span>{skill.name}</span>
                </span>
              ))}
            </div>

            <p className="micro-label text-[#1C1D20] mb-4">Core strengths</p>
            <div className="flex flex-wrap gap-2.5">
              {portfolioData.skills.softSkills.map((skill) => (
                <span
                  key={skill.name}
                  className="px-4 py-1.5 rounded-full bg-[#E9EAEB] text-sm text-[#1C1D20]/85"
                >
                  {skill.name}
                </span>
              ))}
            </div>
          </section>

          {/* Certifications */}
          <section>
            <div className="flex items-end justify-between gap-4 mb-6">
              <p className="micro-label text-[#1C1D20]">
                Certifications ({certs.length})
              </p>
            </div>
            <div className="divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
              {visibleCerts.map((cert) => (
                <a
                  key={`${cert.title}-${cert.date}`}
                  href={cert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group py-5 grid grid-cols-12 gap-4 items-center transition-opacity hover:opacity-75"
                >
                  <div className="col-span-12 sm:col-span-6 flex items-center gap-3">
                    {cert.icon && (
                      <img
                        src={safeAssetUrl(cert.icon)}
                        alt=""
                        loading="lazy"
                        className="w-5 h-5 object-contain shrink-0"
                      />
                    )}
                    <span className="text-[0.98rem] font-normal text-[#1C1D20]">
                      {cert.title}
                    </span>
                  </div>
                  <span className="col-span-6 sm:col-span-3 text-sm text-[#1C1D20]/65">
                    {cert.issuer}
                  </span>
                  <span className="col-span-4 sm:col-span-2 text-sm text-[#1C1D20]/50">
                    {cert.date}
                  </span>
                  <span className="col-span-2 sm:col-span-1 flex justify-end">
                    <ArrowUpRight className="w-4 h-4 text-[#1C1D20]/45 group-hover:text-[#455CE9] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </span>
                </a>
              ))}
            </div>

            {certs.length > 6 && (
              <div className="mt-10 flex justify-center">
                <RoundedButton
                  variant="pill"
                  theme="light"
                  onClick={() => setShowAllCerts((prev) => !prev)}
                >
                  {showAllCerts
                    ? "Show fewer certifications"
                    : `Show all ${certs.length} certifications`}
                </RoundedButton>
              </div>
            )}
          </section>
        </div>
      </main>

      <CurvedFooterDivider bgColor="#FFFFFF" footerBgColor="#1C1D20" />
      <SiteFooter />
    </div>
  );
};

export default AboutPage;
