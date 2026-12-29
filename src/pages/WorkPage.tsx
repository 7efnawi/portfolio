import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  portfolioData,
  slugifyProject,
  safeAssetUrl,
} from "@/lib/portfolio-data";
import { Navbar } from "@/components/layout/Navbar";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { CurvedFooterDivider } from "@/components/motion/CurvedFooterDivider";
import { RoundedButton } from "@/components/motion/RoundedButton";
import { TransitionLink } from "@/components/motion/TransitionContext";
import { WorkPreviewModal } from "@/components/work/WorkPreviewModal";
import { Magnetic } from "@/components/motion/Magnetic";
import { LayoutGrid, List, ArrowUpRight } from "lucide-react";

const TILE_BG = ["#E3E5E7", "#212428", "#D4D2CF", "#E9EAEB", "#DDE1E4", "#E5E0D8"];

const WorkPage = () => {
  const projects = portfolioData.projects.projectList;
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [viewMode, setViewMode] = useState<"list" | "grid">("list");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const categories = useMemo(() => {
    const counts = new Map<string, number>();
    projects.forEach((p) => {
      counts.set(p.category, (counts.get(p.category) || 0) + 1);
    });
    return [
      { label: "All", count: projects.length },
      ...Array.from(counts.entries()).map(([label, count]) => ({ label, count })),
    ];
  }, [projects]);

  const filtered = useMemo(() => {
    if (selectedCategory === "All") return projects;
    return projects.filter((p) => p.category === selectedCategory);
  }, [projects, selectedCategory]);

  return (
    <div className="min-h-screen bg-white text-[#1C1D20] relative">
      <Navbar theme="light" />

      <main className="pt-[clamp(8rem,18vh,13rem)] pb-[clamp(4rem,10vh,7rem)]">
        <div className="editorial-container">
          {/* Editorial Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
            className="max-w-4xl text-[clamp(2.5rem,5.8vw,5.4rem)] leading-[1.06] font-normal tracking-[-0.025em] mb-12 md:mb-16"
          >
            {portfolioData.editorial.workHeadline}
          </motion.h1>

          {/* Filters & View Toggle */}
          <div className="flex flex-wrap items-center justify-between gap-6 mb-12 md:mb-16">
            <div className="flex flex-wrap items-center gap-3">
              {categories.map((cat) => (
                <RoundedButton
                  key={cat.label}
                  variant="pill"
                  theme="light"
                  size="sm"
                  active={selectedCategory === cat.label}
                  onClick={() => {
                    setSelectedCategory(cat.label);
                    setActiveIndex(null);
                  }}
                >
                  <span>{cat.label}</span>
                  <sup className="text-[0.65rem] opacity-65 -top-1.5 relative">
                    {cat.count}
                  </sup>
                </RoundedButton>
              ))}
            </div>

            {/* Desktop List / Grid Toggle */}
            <div className="hidden lg:flex items-center gap-3">
              <Magnetic strength={0.25}>
                <button
                  type="button"
                  onClick={() => setViewMode("list")}
                  aria-label="List view"
                  aria-pressed={viewMode === "list"}
                  className={`w-14 h-14 rounded-full flex items-center justify-center border transition-colors duration-300 ${
                    viewMode === "list"
                      ? "bg-[#1C1D20] text-white border-[#1C1D20]"
                      : "bg-transparent text-[#1C1D20] border-[var(--color-border)] hover:bg-[#455CE9] hover:text-white hover:border-[#455CE9]"
                  }`}
                >
                  <List className="w-5 h-5" />
                </button>
              </Magnetic>
              <Magnetic strength={0.25}>
                <button
                  type="button"
                  onClick={() => setViewMode("grid")}
                  aria-label="Grid view"
                  aria-pressed={viewMode === "grid"}
                  className={`w-14 h-14 rounded-full flex items-center justify-center border transition-colors duration-300 ${
                    viewMode === "grid"
                      ? "bg-[#1C1D20] text-white border-[#1C1D20]"
                      : "bg-transparent text-[#1C1D20] border-[var(--color-border)] hover:bg-[#455CE9] hover:text-white hover:border-[#455CE9]"
                  }`}
                >
                  <LayoutGrid className="w-5 h-5" />
                </button>
              </Magnetic>
            </div>
          </div>

          {/* Desktop List View */}
          {viewMode === "list" && (
            <div
              className="hidden lg:block"
              onMouseLeave={() => setActiveIndex(null)}
            >
              {/* Column Labels */}
              <div className="grid grid-cols-12 gap-6 px-6 pb-5">
                <p className="col-span-5 micro-label text-[#1C1D20]">Project</p>
                <p className="col-span-3 micro-label text-[#1C1D20]">Category</p>
                <p className="col-span-3 micro-label text-[#1C1D20]">Stack</p>
                <p className="col-span-1 micro-label text-[#1C1D20] text-right">
                  View
                </p>
              </div>

              {filtered.map((project, idx) => {
                const slug = slugifyProject(project.title);
                const isDimmed = activeIndex !== null && activeIndex !== idx;

                return (
                  <TransitionLink
                    key={project.title}
                    to={`/work/${slug}`}
                    label={project.title}
                    onMouseEnter={() => setActiveIndex(idx)}
                    className={`group grid grid-cols-12 gap-6 items-center px-6 py-10 border-t border-[var(--color-border)] last:border-b transition-opacity duration-300 ${
                      isDimmed ? "opacity-35" : "opacity-100"
                    }`}
                  >
                    <h2 className="col-span-5 text-[clamp(1.5rem,2.4vw,2.35rem)] font-normal leading-[1.15] tracking-[-0.02em] transition-transform duration-500 ease-[cubic-bezier(0.7,0,0.3,1)] group-hover:-translate-x-2">
                      {project.title}
                    </h2>
                    <p className="col-span-3 text-[0.95rem] text-[#1C1D20]/85 transition-transform duration-500 ease-[cubic-bezier(0.7,0,0.3,1)] group-hover:translate-x-1">
                      {project.category}
                    </p>
                    <p className="col-span-3 text-sm text-[#1C1D20]/60 transition-transform duration-500 ease-[cubic-bezier(0.7,0,0.3,1)] group-hover:translate-x-1">
                      {project.technologies.slice(0, 3).join(", ")}
                    </p>
                    <div className="col-span-1 flex justify-end">
                      <ArrowUpRight className="w-5 h-5 text-[#1C1D20]/50 group-hover:text-[#455CE9] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                    </div>
                  </TransitionLink>
                );
              })}
            </div>
          )}

          {/* Grid View (Desktop when toggled + Always on Tablet/Mobile) */}
          <div
            className={`grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-14 ${
              viewMode === "list" ? "lg:hidden" : ""
            }`}
          >
            {filtered.map((project, idx) => {
              const slug = slugifyProject(project.title);
              return (
                <motion.div
                  key={project.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.45,
                    delay: Math.min(idx * 0.04, 0.25),
                    ease: [0.76, 0, 0.24, 1],
                  }}
                >
                  <TransitionLink
                    to={`/work/${slug}`}
                    label={project.title}
                    className="group block"
                  >
                    <div
                      style={{ backgroundColor: TILE_BG[idx % TILE_BG.length] }}
                      className="aspect-[4/3] w-full p-7 sm:p-9 flex items-center justify-center overflow-hidden"
                    >
                      <img
                        src={safeAssetUrl(project.image)}
                        alt={project.title}
                        loading="lazy"
                        className="w-full h-full object-cover shadow-sm transition-transform duration-500 ease-[cubic-bezier(0.7,0,0.3,1)] group-hover:scale-[1.04]"
                      />
                    </div>
                    <h2 className="mt-5 pb-3 border-b border-[var(--color-border)] text-[clamp(1.35rem,2vw,1.9rem)] font-normal tracking-[-0.02em] leading-snug group-hover:text-[#455CE9] transition-colors">
                      {project.title}
                    </h2>
                    <div className="mt-3 flex items-center justify-between gap-4 text-sm text-[#1C1D20]/70">
                      <span>{project.category}</span>
                      <span className="truncate text-right text-xs text-[#1C1D20]/50">
                        {project.technologies.slice(0, 3).join(" · ")}
                      </span>
                    </div>
                  </TransitionLink>
                </motion.div>
              );
            })}
          </div>
        </div>
      </main>

      {viewMode === "list" && (
        <WorkPreviewModal projects={filtered} activeIndex={activeIndex} />
      )}

      <CurvedFooterDivider bgColor="#FFFFFF" footerBgColor="#1C1D20" />
      <SiteFooter />
    </div>
  );
};

export default WorkPage;
