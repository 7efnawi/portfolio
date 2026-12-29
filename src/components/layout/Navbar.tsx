import { useState } from "react";
import { useLocation } from "react-router-dom";
import { portfolioData } from "@/lib/portfolio-data";
import { getTopNavRoutes } from "@/lib/sections";
import { Magnetic } from "@/components/motion/Magnetic";
import {
  TransitionLink,
  usePageTransition,
} from "@/components/motion/TransitionContext";

interface NavbarProps {
  theme?: "dark" | "light";
}

export const Navbar = ({ theme = "light" }: NavbarProps) => {
  const location = useLocation();
  const { toggleMenu } = usePageTransition();
  const [hoveredPath, setHoveredPath] = useState<string | null>(null);
  const navItems = getTopNavRoutes();
  const { brandCreditPrefix, brandFirstName, brandLastName } =
    portfolioData.editorial;

  const textColor = theme === "dark" ? "text-white" : "text-[#1C1D20]";
  const dotColor = theme === "dark" ? "bg-white" : "bg-[#1C1D20]";

  const isRouteActive = (path: string) => {
    if (path === "/work") {
      return location.pathname === "/work" || location.pathname.startsWith("/work/");
    }
    return location.pathname === path;
  };

  return (
    <header
      className={`w-full absolute top-0 left-0 z-30 px-[clamp(1.25rem,3vw,2.75rem)] py-[clamp(1.25rem,2.4vw,2rem)] flex items-center justify-between ${textColor}`}
    >
      {/* Left Brand Credit — rotates © and reveals full name on hover */}
      <Magnetic strength={0.2}>
        <TransitionLink
          to="/"
          label="Home"
          className="group inline-flex items-center gap-1.5 text-[0.95rem] font-normal tracking-[-0.01em] min-h-[44px] py-1"
        >
          <span className="inline-block transition-transform duration-500 ease-[cubic-bezier(0.7,0,0.3,1)] group-hover:rotate-[360deg]">
            ©
          </span>
          <span className="relative overflow-hidden whitespace-nowrap flex">
            <span className="inline-block transition-transform duration-500 ease-[cubic-bezier(0.7,0,0.3,1)] group-hover:-translate-x-full pr-1">
              {brandCreditPrefix} {brandFirstName}
            </span>
            <span className="inline-block absolute left-0 translate-x-full transition-transform duration-500 ease-[cubic-bezier(0.7,0,0.3,1)] group-hover:translate-x-0">
              {brandFirstName} {brandLastName}
            </span>
          </span>
        </TransitionLink>
      </Magnetic>

      {/* Right Desktop Nav Links */}
      <nav
        aria-label="Primary navigation"
        className="hidden sm:flex items-center gap-8 md:gap-10"
        onMouseLeave={() => setHoveredPath(null)}
      >
        {navItems.map((item) => {
          const active = isRouteActive(item.path);
          const showDot = hoveredPath ? hoveredPath === item.path : active;

          return (
            <Magnetic key={item.id} strength={0.25}>
              <TransitionLink
                to={item.path}
                label={item.label}
                onMouseEnter={() => setHoveredPath(item.path)}
                className="relative flex flex-col items-center py-2 text-[0.95rem] font-normal tracking-[-0.01em]"
              >
                <span>{item.label}</span>
                <span
                  aria-hidden="true"
                  className={`absolute -bottom-0.5 w-1.5 h-1.5 rounded-full transition-transform duration-300 ease-[cubic-bezier(0.7,0,0.3,1)] ${dotColor} ${
                    showDot ? "scale-100" : "scale-0"
                  }`}
                />
              </TransitionLink>
            </Magnetic>
          );
        })}
      </nav>

      {/* Mobile Menu Trigger */}
      <button
        type="button"
        onClick={toggleMenu}
        aria-label="Open navigation menu"
        className="sm:hidden inline-flex items-center gap-2 text-[0.95rem] font-normal min-h-[44px] px-2 -mr-2"
      >
        <span className={`w-1.5 h-1.5 rounded-full ${dotColor}`} />
        <span>Menu</span>
      </button>
    </header>
  );
};
