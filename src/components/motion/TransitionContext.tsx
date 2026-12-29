import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  useRef,
  useEffect,
} from "react";
import { useNavigate, useLocation } from "react-router-dom";

interface TransitionContextValue {
  navigateWithTransition: (to: string, label?: string) => void;
  transitionState: "idle" | "entering" | "exiting";
  transitionLabel: string;
  isMenuOpen: boolean;
  setMenuOpen: (open: boolean) => void;
  toggleMenu: () => void;
}

const TransitionContext = createContext<TransitionContextValue | null>(null);

const ROUTE_LABELS: Record<string, string> = {
  "/": "Home",
  "/work": "Work",
  "/about": "About",
  "/contact": "Contact",
};

export const TransitionProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [transitionState, setTransitionState] = useState<
    "idle" | "entering" | "exiting"
  >("idle");
  const [transitionLabel, setTransitionLabel] = useState("Home");
  const [isMenuOpen, setMenuOpen] = useState(false);

  const timerEnterRef = useRef<number | null>(null);
  const timerExitRef = useRef<number | null>(null);

  const clearTimers = () => {
    if (timerEnterRef.current) window.clearTimeout(timerEnterRef.current);
    if (timerExitRef.current) window.clearTimeout(timerExitRef.current);
  };

  useEffect(() => {
    return () => clearTimers();
  }, []);

  const toggleMenu = useCallback(() => {
    setMenuOpen((prev) => !prev);
  }, []);

  const navigateWithTransition = useCallback(
    (to: string, label?: string) => {
      setMenuOpen(false);

      if (to === location.pathname) {
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (prefersReduced) {
        navigate(to);
        window.scrollTo(0, 0);
        return;
      }

      const resolvedLabel =
        label ||
        ROUTE_LABELS[to] ||
        (to.startsWith("/work/") ? "Case Study" : "Loading");

      clearTimers();
      setTransitionLabel(resolvedLabel);
      setTransitionState("entering");

      timerEnterRef.current = window.setTimeout(() => {
        navigate(to);
        window.scrollTo(0, 0);
        setTransitionState("exiting");

        timerExitRef.current = window.setTimeout(() => {
          setTransitionState("idle");
        }, 560);
      }, 360);
    },
    [location.pathname, navigate]
  );

  return (
    <TransitionContext.Provider
      value={{
        navigateWithTransition,
        transitionState,
        transitionLabel,
        isMenuOpen,
        setMenuOpen,
        toggleMenu,
      }}
    >
      {children}
    </TransitionContext.Provider>
  );
};

export const usePageTransition = () => {
  const ctx = useContext(TransitionContext);
  if (!ctx) {
    throw new Error("usePageTransition must be used within TransitionProvider");
  }
  return ctx;
};

interface TransitionLinkProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  to: string;
  label?: string;
}

export const TransitionLink = ({
  to,
  label,
  onClick,
  children,
  ...rest
}: TransitionLinkProps) => {
  const { navigateWithTransition } = usePageTransition();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    onClick?.(e);
    navigateWithTransition(to, label);
  };

  return (
    <a href={to} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
};
