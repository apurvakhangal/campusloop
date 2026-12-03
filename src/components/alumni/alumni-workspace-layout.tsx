import { type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  BookOpen,
  BookOpenCheck,
  CalendarDays,
  CheckCircle2,
  CircleHelp,
  Clock3,
  LayoutDashboard,
  Menu,
  MessageCircle,
  UserRound,
  UsersRound,
  X,
} from "lucide-react";

import { BrandMark } from "@/components/common/brand-mark";
import { useWorkspaceNavigation } from "@/hooks/use-workspace-navigation";
import { getAlumniInitials } from "@/lib/alumni-portal-data";
import { useAlumniPortalState } from "@/lib/alumni-portal-state";

export type AlumniWorkspaceSection =
  "overview" | "profile" | "requests" | "availability" | "bookings" | "experiences" | "resources";

const futurePages = [
  { section: "profile", label: "My Profile", icon: UserRound },
  { section: "availability", label: "Availability", icon: CalendarDays },
  { section: "bookings", label: "Bookings", icon: Clock3 },
  { section: "experiences", label: "Interview Experiences", icon: BookOpenCheck },
  { section: "resources", label: "Resources", icon: BookOpen },
] as const;

export function AlumniWorkspaceLayout({
  active,
  children,
}: {
  active: AlumniWorkspaceSection;
  children: ReactNode;
}) {
  const { isDrawerOpen, isDesktopCollapsed, isExpanded, toggleNavigation, closeMobileNavigation } =
    useWorkspaceNavigation();
  const { state } = useAlumniPortalState();
  const profile = state.profile;
  const initials = getAlumniInitials(profile.name);
  const navigationToggle = (
    <button
      aria-label={`${isExpanded === undefined ? "Toggle" : isExpanded ? "Close" : "Open"} Alumni navigation`}
      aria-controls="student-workspace-navigation"
      aria-expanded={isExpanded}
      className={`student-icon-button ${isDrawerOpen ? "student-sidebar__menu" : "student-topbar__menu"}`}
      onClick={toggleNavigation}
      type="button"
    >
      {isDrawerOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
    </button>
  );

  return (
    <div
      className={`student-workspace alumni-workspace${isDesktopCollapsed ? " is-sidebar-collapsed" : ""}`}
    >
      {isDrawerOpen ? (
        <button
          aria-controls="student-workspace-navigation"
          aria-label="Dismiss Alumni navigation overlay"
          className="student-sidebar-scrim"
          onClick={closeMobileNavigation}
          type="button"
        />
      ) : null}
      <aside
        className={`student-sidebar alumni-sidebar${isDrawerOpen ? " is-open" : ""}`}
        id="student-workspace-navigation"
      >
        <div className="student-sidebar__brand">
          <BrandMark ariaLabel="CampusLoop home" href="/" />
          <span className="student-sidebar__label">ALUMNI SPACE</span>
          {isDrawerOpen ? navigationToggle : null}
        </div>
        <div className="student-profile-switcher">
          <span className="student-avatar alumni-avatar">{initials}</span>
          <span className="student-profile-switcher__copy">
            <strong>{profile.name}’s workspace</strong>
            <small>Alumni · Preview mode</small>
          </span>
        </div>
        <nav aria-label="Alumni workspace navigation" className="student-sidebar__nav">
          <div className="student-nav-group">
            <p className="student-nav-group__label">Your workspace</p>
            <Link
              aria-current={active === "overview" ? "page" : undefined}
              className={`student-nav-link${active === "overview" ? " is-active" : ""}`}
              onClick={closeMobileNavigation}
              to="/alumni/dashboard"
            >
              <LayoutDashboard aria-hidden="true" />
              <span>Overview</span>
            </Link>
            <Link
              aria-current={active === "requests" ? "page" : undefined}
              className={`student-nav-link${active === "requests" ? " is-active" : ""}`}
              onClick={closeMobileNavigation}
              params={{ section: "mentorship-requests" }}
              to="/alumni/$section"
            >
              <MessageCircle aria-hidden="true" />
              <span>Mentorship Requests</span>
            </Link>
            {futurePages.slice(0, 3).map(({ section, label, icon: Icon }) => (
              <Link
                aria-current={active === section ? "page" : undefined}
                className={`student-nav-link${active === section ? " is-active" : ""}`}
                key={section}
                onClick={closeMobileNavigation}
                params={{ section }}
                to="/alumni/$section"
              >
                <Icon aria-hidden="true" />
                <span>{label}</span>
              </Link>
            ))}
          </div>
          <div className="student-nav-group">
            <p className="student-nav-group__label">Share what you know</p>
            {futurePages.slice(3).map(({ section, label, icon: Icon }) => (
              <Link
                aria-current={active === section ? "page" : undefined}
                className={`student-nav-link${active === section ? " is-active" : ""}`}
                key={section}
                onClick={closeMobileNavigation}
                params={{ section }}
                to="/alumni/$section"
              >
                <Icon aria-hidden="true" />
                <span>{label}</span>
              </Link>
            ))}
          </div>
        </nav>
        <div className="student-sidebar__bottom">
          <Link
            className="student-sidebar-help"
            params={{ section: "mentorship-requests" }}
            to="/alumni/$section"
            onClick={closeMobileNavigation}
          >
            <CircleHelp aria-hidden="true" />
            <span>
              <strong>Mentorship, at your pace</strong>
              <small>Review your incoming requests</small>
            </span>
          </Link>
          <Link className="student-sidebar__home" to="/">
            <ArrowLeft aria-hidden="true" /> Back to CampusLoop home
          </Link>
        </div>
      </aside>
      <div className="student-workspace__main">
        <header className="student-topbar">
          {!isDrawerOpen ? navigationToggle : null}
          <div className="student-topbar__context">
            <span>CampusLoop</span>
            <span aria-hidden="true">/</span>
            <strong>Alumni workspace</strong>
          </div>
          <div className="student-topbar__actions">
            <span className="student-topbar__mode">DEMO PREVIEW</span>
            <Link
              className="student-topbar__profile alumni-topbar-profile"
              params={{ section: "profile" }}
              to="/alumni/$section"
            >
              <span className="student-avatar student-avatar--small alumni-avatar">{initials}</span>
              <span>{profile.name}</span>
              <CheckCircle2 aria-hidden="true" />
            </Link>
          </div>
        </header>
        <main className="student-content">
          <div className="student-content__inner">
            {children}
            <p className="alumni-demo-note">
              <UsersRound aria-hidden="true" />
              Preview mode · Dashboard activity stays in this browser tab.
            </p>
          </div>
        </main>
      </div>
    </div>
  );
}
