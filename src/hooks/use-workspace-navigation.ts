import { useEffect, useState } from "react";

const compactViewportQuery = "(max-width: 64rem)";

export function useWorkspaceNavigation() {
  const [isCompactViewport, setIsCompactViewport] = useState<boolean | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [desktopCollapsed, setDesktopCollapsed] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia(compactViewportQuery);
    const updateViewport = () => {
      const isCompact = mediaQuery.matches || window.innerWidth <= 1024;
      setIsCompactViewport(isCompact);
      if (!isCompact) setMobileOpen(false);
    };

    updateViewport();
    mediaQuery.addEventListener("change", updateViewport);
    return () => mediaQuery.removeEventListener("change", updateViewport);
  }, []);

  const toggleNavigation = () => {
    const isCompact = window.matchMedia(compactViewportQuery).matches || window.innerWidth <= 1024;
    setIsCompactViewport(isCompact);
    if (isCompact) {
      setMobileOpen((open) => !open);
    } else {
      setDesktopCollapsed((collapsed) => !collapsed);
    }
  };

  const closeMobileNavigation = () => setMobileOpen(false);

  return {
    isDrawerOpen: isCompactViewport === true && mobileOpen,
    isDesktopCollapsed: isCompactViewport === false && desktopCollapsed,
    isExpanded:
      isCompactViewport === null ? undefined : isCompactViewport ? mobileOpen : !desktopCollapsed,
    toggleNavigation,
    closeMobileNavigation,
  };
}
