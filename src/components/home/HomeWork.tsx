import { useState } from "react";
import {
  portfolioData,
  slugifyProject,
  safeAssetUrl,
} from "@/lib/portfolio-data";
import { TransitionLink } from "@/components/motion/TransitionContext";
import { RoundedButton } from "@/components/motion/RoundedButton";
import { WorkPreviewModal } from "@/components/work/WorkPreviewModal";

const FEATURED_INDICES = [0, 1, 2, 4];
const TILE_BG = ["#E3E5E7", "#212428", "#D4D2CF", "#E9EAEB"];

export const HomeWork = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const allProjects = portfolioData.projects.projectList;
  const featured = FEATURED_INDICES.map((i) => allProjects[i]).filter(Boolean);

  return (
    <section className="relative bg-white text-[#1C1D20] pb-[clamp(4rem,10vh,7rem)]">
      <div className="editorial-container">
        <p className="micro-label text-[#1C1D20] mb-7 md:mb-9">Recent work</p>

        {/* Desktop Interactive Hairline List */}
        <div
          className="hidden lg:block"
          onMouseLeave={() => setActiveIndex(null)}
        >
          {featured.map((project, idx) => {
            const slug = slugifyProject(project.title);
            const isActive = activeIndex === idx;
            const isDimmed = activeIndex !== null && !isActive;

            return (
              <TransitionLink
                key={project.title}
                to={`/work/${slug}`}
                label={project.title}
                onMouseEnter={() => setActiveIndex(idx)}
                className={`group flex items-center justify-between gap-8 px-6 xl:px-10 py-11 xl:py-14 border-t border-[var(--color-border)] last:border-b transition-opacity duration-300 ${
                  isDimmed ? "opacity-35" : "opacity-100"
                }`}
              >
                <h3 className="text-[clamp(2rem,4vw,4rem)] font-normal leading-[1.08] tracking-[-0.025em] transition-transform duration-500 ease-[cubic-bezier(0.7,0,0.3,1)] group-hover:-translate-x-3 max-w-[68%]">
                  {project.title}
                </h3>
                <div className="text-right transition-transform duration-500 ease-[cubic-bezier(0.7,0,0.3,1)] group-hover:translate-x-3 shrink-0">
                  <p className="text-[0.98rem] text-[#1C1D20]">
                    {project.category}
                  </p>
                  <p className="text-xs text-[#1C1D20]/55 mt-1">
                    {project.technologies.slice(0, 3).join(" · ")}
                  </p>
                </div>
              </TransitionLink>
            );
          })}
        </div>

        {/* Tablet / Mobile Framed Card Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 lg:hidden">
          {featured.map((project, idx) => {
            const slug = slugifyProject(project.title);
            return (
              <TransitionLink
                key={project.title}
                to={`/work/${slug}`}
                label={project.title}
                className="group block"
              >
                <div
                  style={{ backgroundColor: TILE_BG[idx % TILE_BG.length] }}
                  className="aspect-[4/3] w-full p-6 sm:p-7 flex items-center justify-center overflow-hidden"
                >
                  <img
                    src={safeAssetUrl(project.image)}
                    alt={project.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.7,0,0.3,1)] group-hover:scale-[1.03]"
                  />
                </div>
                <h3 className="mt-5 pb-3 border-b border-[var(--color-border)] text-2xl font-normal tracking-[-0.02em] leading-snug">
                  {project.title}
                </h3>
                <div className="mt-3 flex items-center justify-between text-sm text-[#1C1D20]/70">
                  <span>{project.category}</span>
                  <span>{project.technologies.slice(0, 2).join(" / ")}</span>
                </div>
              </TransitionLink>
            );
          })}
        </div>

        {/* Centered "More work" Pill CTA */}
        <div className="mt-16 md:mt-20 flex justify-center">
          <RoundedButton
            variant="pill"
            theme="light"
            size="lg"
            to="/work"
            label="Work"
          >
            <span>More work</span>
            <sup className="text-[0.65rem] opacity-60 -top-2 relative">
              {allProjects.length}
            </sup>
          </RoundedButton>
        </div>
      </div>

      {/* Desktop Cursor-Following Preview */}
      <WorkPreviewModal projects={featured} activeIndex={activeIndex} />
    </section>
  );
};
