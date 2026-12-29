import React, { useRef, useState } from "react";
import { Magnetic } from "./Magnetic";
import { usePageTransition } from "./TransitionContext";

interface RoundedButtonProps {
  variant?: "round" | "pill";
  theme?: "dark" | "light" | "blue";
  fillColor?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
  textClassName?: string;
  onClick?: (e: React.MouseEvent<HTMLElement>) => void;
  href?: string;
  to?: string;
  label?: string;
  external?: boolean;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  active?: boolean;
  ariaLabel?: string;
  children: React.ReactNode;
}

/**
 * Dennis Snellenberg-style magnetic button with a rising elliptical liquid fill on hover.
 */
export const RoundedButton = ({
  variant = "pill",
  theme = "light",
  fillColor,
  size = "md",
  className = "",
  textClassName = "",
  onClick,
  href,
  to,
  label,
  external = false,
  type = "button",
  disabled = false,
  active = false,
  ariaLabel,
  children,
}: RoundedButtonProps) => {
  const { navigateWithTransition } = usePageTransition();
  const [fillPhase, setFillPhase] = useState<"idle" | "in" | "out">("idle");
  const resetTimerRef = useRef<number | null>(null);

  const handleMouseEnter = () => {
    if (disabled) return;
    if (resetTimerRef.current) {
      window.clearTimeout(resetTimerRef.current);
      resetTimerRef.current = null;
    }
    setFillPhase("in");
  };

  const handleMouseLeave = () => {
    if (disabled) return;
    setFillPhase("out");
    resetTimerRef.current = window.setTimeout(() => {
      setFillPhase("idle");
    }, 320);
  };

  const resolvedFill =
    fillColor ||
    (theme === "blue"
      ? "#334BD3"
      : theme === "dark"
      ? "#455CE9"
      : "#455CE9");

  const themeClasses = (() => {
    if (active) {
      return "bg-[#1C1D20] text-white border border-[#1C1D20]";
    }
    if (theme === "blue") {
      return "bg-[#455CE9] text-white border border-transparent";
    }
    if (theme === "dark") {
      return "bg-[#1C1D20] text-white border border-[rgba(255,255,255,0.22)]";
    }
    return "bg-transparent text-[#1C1D20] border border-[rgba(28,29,32,0.2)] hover:text-white";
  })();

  const sizeClasses = (() => {
    if (variant === "round") {
      if (size === "sm") return "w-28 h-28 md:w-32 md:h-32 text-sm";
      if (size === "lg") return "w-40 h-40 md:w-48 md:h-48 text-base";
      return "w-36 h-36 md:w-44 md:h-44 text-[0.95rem]";
    }
    if (size === "sm") return "h-11 px-5 text-sm rounded-full";
    if (size === "lg") return "h-[4.25rem] px-10 text-base rounded-full";
    return "h-14 md:h-[4.1rem] px-8 md:px-10 text-[0.95rem] rounded-full";
  })();

  const fillStyle: React.CSSProperties = {
    backgroundColor: resolvedFill,
    top: fillPhase === "in" ? "-25%" : fillPhase === "out" ? "-150%" : "100%",
    transition:
      fillPhase === "idle"
        ? "none"
        : "top 0.42s cubic-bezier(0.7, 0, 0.3, 1)",
  };

  const sharedClasses = `relative inline-flex items-center justify-center overflow-hidden cursor-pointer select-none transition-colors duration-300 ${
    variant === "round" ? "rounded-full" : ""
  } ${themeClasses} ${sizeClasses} ${
    disabled ? "opacity-50 pointer-events-none" : ""
  } ${className}`;

  const innerContent = (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-[-25%] w-[150%] h-[150%] rounded-[50%]"
        style={fillStyle}
      />
      <Magnetic strength={0.18} className="relative z-10">
        <span
          className={`relative z-10 inline-flex items-center justify-center gap-1.5 font-normal tracking-[-0.01em] whitespace-nowrap transition-colors duration-300 ${
            fillPhase === "in" && !active ? "text-white" : ""
          } ${textClassName}`}
        >
          {children}
        </span>
      </Magnetic>
    </>
  );

  if (to) {
    return (
      <Magnetic strength={0.28}>
        <a
          href={to}
          aria-label={ariaLabel}
          className={sharedClasses}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          onClick={(e) => {
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
            e.preventDefault();
            onClick?.(e);
            navigateWithTransition(to, label);
          }}
        >
          {innerContent}
        </a>
      </Magnetic>
    );
  }

  if (href) {
    return (
      <Magnetic strength={0.28}>
        <a
          href={href}
          aria-label={ariaLabel}
          target={external ? "_blank" : undefined}
          rel={external ? "noopener noreferrer" : undefined}
          className={sharedClasses}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          onClick={onClick}
        >
          {innerContent}
        </a>
      </Magnetic>
    );
  }

  return (
    <Magnetic strength={0.28}>
      <button
        type={type}
        disabled={disabled}
        aria-label={ariaLabel}
        className={sharedClasses}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onClick={onClick}
      >
        {innerContent}
      </button>
    </Magnetic>
  );
};
