import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { BrandMark } from "@/components/common/brand-mark";

const navigationLinks = [
  { label: "Home", href: "#home" },
  { label: "Explore", href: "#opportunities" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Mentorship", href: "#mentorship" },
  { label: "Community", href: "#community" },
  { label: "Workspaces", href: "#workspaces" },
];

function NavigationLinks({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <>
      {navigationLinks.map((link) => (
        <a className="nav-link" href={link.href} key={link.label} onClick={onNavigate}>
          {link.label}
        </a>
      ))}
    </>
  );
}

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeMenu = () => setMobileOpen(false);

  return (
    <>
      <div className="announcement-strip">
        <p>Campus placements are better when we move together.</p>
        <span aria-hidden="true">·</span>
        <p>Opportunities, people and preparation in one place</p>
      </div>
      <header className="site-header" id="top">
        <div className="site-container site-header__inner">
          <BrandMark />
          <nav className="desktop-nav" aria-label="Primary navigation">
            <NavigationLinks />
          </nav>
          <div className="site-header__actions">
            <Button asChild className="workspace-header-link" size="sm" variant="ghost">
              <a href="#workspaces">Choose a space</a>
            </Button>
            <Button asChild className="login-button" variant="ghost">
              <a href="/login">Log in</a>
            </Button>
            <Button asChild className="campus-button campus-button--pink header-join" size="sm">
              <a href="/signup">
                Join CampusLoop <ArrowUpRight aria-hidden="true" />
              </a>
            </Button>
            <Button
              aria-controls="mobile-navigation"
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="menu-toggle"
              onClick={() => setMobileOpen((open) => !open)}
              size="icon"
              type="button"
              variant="ghost"
            >
              {mobileOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
            </Button>
          </div>
          <nav
            aria-label="Mobile navigation"
            className="mobile-nav"
            hidden={!mobileOpen}
            id="mobile-navigation"
          >
            <NavigationLinks onNavigate={closeMenu} />
            <Button
              asChild
              className="campus-button campus-button--ink"
              onClick={closeMenu}
              size="sm"
            >
              <a href="#workspaces">Choose a workspace</a>
            </Button>
            <Button asChild variant="ghost">
              <a href="/login" onClick={closeMenu}>
                Log in
              </a>
            </Button>
            <Button asChild className="campus-button campus-button--pink" size="sm">
              <a href="/signup" onClick={closeMenu}>
                Join CampusLoop <ArrowUpRight aria-hidden="true" />
              </a>
            </Button>
          </nav>
        </div>
      </header>
    </>
  );
}
