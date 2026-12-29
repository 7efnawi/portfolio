import { useRef, useState } from "react";
import { useParams } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  portfolioData,
  getProjectBySlug,
  getNextProject,
  safeAssetUrl,
} from "@/lib/portfolio-data";
import { Navbar } from "@/components/layout/Navbar";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { CurvedFooterDivider } from "@/components/motion/CurvedFooterDivider";
import { RoundedButton } from "@/components/motion/RoundedButton";
import { TransitionLink } from "@/components/motion/TransitionContext";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import NotFound from "./NotFound";

const ProjectDetailPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const [hoverNext, setHoverNext] = useState(false);
  const heroMediaRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroMediaRef,
    offset: ["start end", "end start"],
  });
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.06]);

  if (!slug) return <NotFound />;
  const found = getProjectBySlug(slug);
  if (!found) return <NotFound />;

  const { project, index } = found;
  const next = getNextProject(index);
  const primaryUrl = project.demo || project.github;
  const primaryLabel = project.demo ? "Live Demo" : "GitHub";
  const secondaryUrl = project.demo && project.github ? project.github : "";

  return (
    <div className="min-h-screen bg-white text-[#1C1D20] relative">
      <Navbar theme="light" />

      <main className="pt-[clamp(7.5rem,16vh,12rem)] pb-[clamp(4.5rem,12vh,8.5rem)]">
        <div className="editorial-container">
          {/* Back link */}
          <TransitionLink
            to="/work"
            label="Work"
            className="inline-flex items-center gap-2 text-sm text-[#1C1D20]/60 hover:text-[#1C1D20] mb-8 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to all work</span>
          </TransitionLink>

          {/* Project Title */}
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
            className="max-w-5xl text-[clamp(2.25rem,5.2vw,4.75rem)] leading-[1.06] font-normal tracking-[-0.025em] mb-14 md:mb-20"
          >
            {project.title}
          </motion.h1>

          {/* 3-Column Metadata Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 mb-16 md:mb-24">
            <div>
              <p className="micro-label text-[#1C1D20] mb-3">
                Category / Domain
              </p>
              <div className="editorial-stripe mb-4" />
              <p className="text-base text-[#1C1D20]">{project.category}</p>
            </div>
            <div>
              <p className="micro-label text-[#1C1D20] mb-3">Core Stack</p>
              <div className="editorial-stripe mb-4" />
              <p className="text-base text-[#1C1D20]">
                {project.technologies.slice(0, 4).join(" · ")}
              </p>
            </div>
            <div>
              <p className="micro-label text-[#1C1D20] mb-3">Links</p>
              <div className="editorial-stripe mb-4" />
              <div className="flex flex-wrap gap-4">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-link text-base text-[#1C1D20] gap-1"
                  >
                    <span>Source Code</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                )}
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-link text-base text-[#1C1D20] gap-1"
                  >
                    <span>Live Demo</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                )}
                {!project.github && !project.demo && (
                  <span className="text-base text-[#1C1D20]/60">
                    Internal / Case Study
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Hero Visual Frame + Overlapping Circular CTA */}
          <div ref={heroMediaRef} className="relative mb-20 md:mb-28">
            {primaryUrl && (
              <div className="hidden sm:block absolute right-[6%] md:right-[8%] -top-16 md:-top-20 z-20">
                <RoundedButton
                  variant="round"
                  theme="blue"
                  href={primaryUrl}
                  external
                >
                  <span>{primaryLabel}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </RoundedButton>
              </div>
            )}

            <div className="w-full aspect-[16/10] bg-[#E9EAEB] p-6 sm:p-10 md:p-14 flex items-center justify-center overflow-hidden">
              <motion.img
                style={{ scale: imageScale }}
                src={safeAssetUrl(project.image)}
                alt={project.title}
                className="w-full h-full object-cover shadow-lg will-change-transform"
              />
            </div>

            {primaryUrl && (
              <div className="sm:hidden mt-6 flex flex-wrap gap-3">
                <RoundedButton
                  variant="pill"
                  theme="blue"
                  href={primaryUrl}
                  external
                >
                  <span>{primaryLabel}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </RoundedButton>
                {secondaryUrl && (
                  <RoundedButton
                    variant="pill"
                    theme="light"
                    href={secondaryUrl}
                    external
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </RoundedButton>
                )}
              </div>
            )}
          </div>

          {/* Editorial Narrative */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 mb-16 md:mb-20">
            <div>
              <p className="micro-label text-[#1C1D20] mb-3">01</p>
              <div className="editorial-stripe mb-6" />
              <h2 className="text-2xl md:text-3xl font-normal tracking-[-0.02em] mb-4">
                Overview
              </h2>
              <p className="text-[1rem] leading-[1.72] text-[#1C1D20]/80">
                {project.description}
              </p>
            </div>

            <div>
              <p className="micro-label text-[#1C1D20] mb-3">02</p>
              <div className="editorial-stripe mb-6" />
              <h2 className="text-2xl md:text-3xl font-normal tracking-[-0.02em] mb-4">
                Measurable Impact
              </h2>
              <p className="text-[1rem] leading-[1.72] text-[#1C1D20]/80">
                {project.impact}
              </p>
            </div>
          </div>

          {/* Technologies & Secondary Action */}
          <div className="pt-8 border-t border-[var(--color-border)] flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex flex-wrap gap-2.5">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-4 py-1.5 rounded-full text-sm border border-[var(--color-border)] text-[#1C1D20]/85"
                >
                  {tech}
                </span>
              ))}
            </div>

            {secondaryUrl && (
              <RoundedButton
                variant="pill"
                theme="light"
                size="sm"
                href={secondaryUrl}
                external
              >
                <span>View Repository</span>
                <ArrowUpRight className="w-4 h-4" />
              </RoundedButton>
            )}
          </div>
        </div>
      </main>

      {/* Curved Dome Transition into Next Case Dark Footer */}
      <CurvedFooterDivider bgColor="#FFFFFF" footerBgColor="#1C1D20" />

      <section className="relative bg-[#1C1D20] text-white pt-[clamp(4rem,10vh,7rem)] pb-12 overflow-hidden">
        <div className="editorial-container flex flex-col items-center text-center">
          <p className="micro-label text-white mb-6">Next case</p>

          <TransitionLink
            to={`/work/${next.slug}`}
            label={next.project.title}
            onMouseEnter={() => setHoverNext(true)}
            onMouseLeave={() => setHoverNext(false)}
            className="group relative flex flex-col items-center"
          >
            <h2 className="max-w-4xl text-[clamp(2rem,4.8vw,4.5rem)] leading-[1.08] font-normal tracking-[-0.025em] transition-opacity duration-300 group-hover:opacity-65">
              {next.project.title}
            </h2>

            {/* Rising Case Preview Card */}
            <div className="mt-10 w-[260px] sm:w-[340px] aspect-[4/3] overflow-hidden bg-[#2B2C30] p-4 transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:-translate-y-2">
              <img
                src={safeAssetUrl(next.project.image)}
                alt={next.project.title}
                loading="lazy"
                className={`w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] ${
                  hoverNext ? "scale-105" : "scale-100"
                }`}
              />
            </div>
          </TransitionLink>

          <div className="w-full editorial-stripe-light mt-14 mb-12" />

          <RoundedButton
            variant="pill"
            theme="dark"
            to="/work"
            label="Work"
          >
            <span>All work</span>
            <sup className="text-[0.65rem] opacity-65 -top-1.5 relative">
              {portfolioData.projects.projectList.length}
            </sup>
          </RoundedButton>
        </div>
      </section>

      <SiteFooter compact />
    </div>
  );
};

export default ProjectDetailPage;
