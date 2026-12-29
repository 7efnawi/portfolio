import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  portfolioData,
  slugifyProject,
  safeAssetUrl,
} from "@/lib/portfolio-data";
import { TransitionLink } from "@/components/motion/TransitionContext";

const ROW1_BG = ["#E3E5E7", "#D6D7DC", "#212428", "#E3E3E3"];
const ROW2_BG = ["#D4D2CF", "#E5E0D8", "#1C1D20", "#DDE1E4"];

export const HomeGallery = () => {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const x1 = useTransform(scrollYProgress, [0, 1], ["-4%", "4%"]);
  const x2 = useTransform(scrollYProgress, [0, 1], ["4%", "-4%"]);

  const projects = portfolioData.projects.projectList;
  const row1 = projects.slice(0, 4);
  const row2 = projects.slice(4, 8);

  if (row1.length < 4 || row2.length < 4) return null;

  return (
    <section
      ref={containerRef}
      aria-label="Selected project previews"
      className="hidden sm:flex flex-col gap-6 md:gap-8 pt-6 pb-20 bg-white overflow-x-clip"
    >
      <div className="w-full max-w-[2200px] mx-auto flex flex-col gap-6 md:gap-8">
      <motion.div
        style={{ x: x1 }}
        className="flex gap-6 md:gap-8 w-[114%] -ml-[7%] will-change-transform"
      >
        {row1.map((project, idx) => (
          <TransitionLink
            key={`r1-${project.title}`}
            to={`/work/${slugifyProject(project.title)}`}
            label={project.title}
            style={{ backgroundColor: ROW1_BG[idx % ROW1_BG.length] }}
            className="group w-1/4 aspect-[4/3] p-6 md:p-8 flex items-center justify-center overflow-hidden shrink-0"
          >
            <img
              src={safeAssetUrl(project.image)}
              alt={project.title}
              loading="lazy"
              className="w-full h-full object-cover shadow-sm transition-transform duration-500 ease-[cubic-bezier(0.7,0,0.3,1)] group-hover:scale-[1.04]"
            />
          </TransitionLink>
        ))}
      </motion.div>

      <motion.div
        style={{ x: x2 }}
        className="flex gap-6 md:gap-8 w-[114%] -ml-[7%] will-change-transform"
      >
        {row2.map((project, idx) => (
          <TransitionLink
            key={`r2-${project.title}`}
            to={`/work/${slugifyProject(project.title)}`}
            label={project.title}
            style={{ backgroundColor: ROW2_BG[idx % ROW2_BG.length] }}
            className="group w-1/4 aspect-[4/3] p-6 md:p-8 flex items-center justify-center overflow-hidden shrink-0"
          >
            <img
              src={safeAssetUrl(project.image)}
              alt={project.title}
              loading="lazy"
              className="w-full h-full object-cover shadow-sm transition-transform duration-500 ease-[cubic-bezier(0.7,0,0.3,1)] group-hover:scale-[1.04]"
            />
          </TransitionLink>
        ))}
      </motion.div>
      </div>
    </section>
  );
};
