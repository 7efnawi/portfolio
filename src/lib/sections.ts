export interface NavRouteItem {
  id: string;
  label: string;
  path: string;
}

export const NAV_ROUTES: readonly NavRouteItem[] = [
  { id: "home", label: "Home", path: "/" },
  { id: "work", label: "Work", path: "/work" },
  { id: "about", label: "About", path: "/about" },
  { id: "contact", label: "Contact", path: "/contact" },
] as const;

export const getTopNavRoutes = (): NavRouteItem[] =>
  NAV_ROUTES.filter((route) => route.id !== "home");

export const getDrawerNavRoutes = (): NavRouteItem[] => [...NAV_ROUTES];
