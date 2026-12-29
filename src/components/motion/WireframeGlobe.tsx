interface WireframeGlobeProps {
  size?: number;
  strokeColor?: string;
  className?: string;
}

/**
 * Minimalist wireframe globe icon echoing Dennis Snellenberg's location badge and About divider.
 */
export const WireframeGlobe = ({
  size = 34,
  strokeColor = "currentColor",
  className = "",
}: WireframeGlobeProps) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`globe-spin ${className}`}
      aria-hidden="true"
    >
      <circle cx="20" cy="20" r="17" stroke={strokeColor} strokeWidth="1.4" />
      <ellipse
        cx="20"
        cy="20"
        rx="8.5"
        ry="17"
        stroke={strokeColor}
        strokeWidth="1.4"
      />
      <line
        x1="20"
        y1="3"
        x2="20"
        y2="37"
        stroke={strokeColor}
        strokeWidth="1.2"
      />
      <line
        x1="3"
        y1="20"
        x2="37"
        y2="20"
        stroke={strokeColor}
        strokeWidth="1.4"
      />
      <path
        d="M5.5 11.5C10 14 14.8 15 20 15C25.2 15 30 14 34.5 11.5"
        stroke={strokeColor}
        strokeWidth="1.2"
      />
      <path
        d="M5.5 28.5C10 26 14.8 25 20 25C25.2 25 30 26 34.5 28.5"
        stroke={strokeColor}
        strokeWidth="1.2"
      />
    </svg>
  );
};
