import { type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  BellRing,
  BookCheck,
  Building2,
  CalendarDays,
  ChartNoAxesCombined,
  ClipboardCheck,
  ClipboardList,
  FileCheck2,
  FileText,
  LayoutDashboard,
  Menu,
  Megaphone,
  UsersRound,
  X,
} from "lucide-react";

import { BrandMark } from "@/components/common/brand-mark";
import { useWorkspaceNavigation } from "@/hooks/use-workspace-navigation";
import { getTpcCompanyInitials, type TpcSectionId } from "@/lib/tpc-portal-data";

type TpcWorkspaceSection = "overview" | TpcSectionId;

const operationsNavigation = [
  { section: "companies", label: "Companies", icon: Building2 },
  { section: "drives", label: "Placement Drives", icon: CalendarDays },
  { section: "applications", label: "Applications", icon: ClipboardList },
  { section: "shortlists", label: "Shortlists & Recruitment", icon: UsersRound },
  { section: "announcements", label: "Announcements", icon: Megaphone },
] as const satisfies {
  section: TpcSectionId;
  label: string;
  icon: typeof Building2;
}[];

const governanceNavigation = [
  { section: "experience-verification", label: "Experience Verification", icon: BookCheck },
  { section: "recruiter-forms", label: "Recruiter Forms", icon: FileText },
  { section: "compliance", label: "Compliance", icon: FileCheck2 },
  { section: "reports", label: "Reports & Analytics", icon: ChartNoAxesCombined },
] as const satisfies {
  section: TpcSectionId;
  label: string;
  icon: typeof Building2;
}[];

export function TpcWorkspaceLayout({
  active,
  children,
}: {
  active: TpcWorkspaceSection;
  children: ReactNode;
}) {
  const { isDrawerOpen, isDesktopCollapsed, isExpanded, toggleNavigation, closeMobileNavigation } =
    useWorkspaceNavigation();
  const coordinator = { name: "Rhea Kulkarni", role: "TPC Coordinator" };
  const initials = getTpcCompanyInitials(coordinator.name);
  const navigationToggle = (
    <button
      aria-label={`${isExpanded === undefined ? "Toggle" : isExpanded ? "Close" : "Open"} TPC navigation`}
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
      className={`student-workspace tpc-workspace${isDesktopCollapsed ? " is-sidebar-collapsed" : ""}`}
    >
      {isDrawerOpen ? (
        <button
          aria-controls="student-workspace-navigation"
          aria-label="Dismiss TPC navigation overlay"
          className="student-sidebar-scrim"
          onClick={closeMobileNavigation}
          type="button"
        />
      ) : null}
      <aside
        className={`student-sidebar tpc-sidebar${isDrawerOpen ? " is-open" : ""}`}
        id="student-workspace-navigation"
      >
        <div className="student-sidebar__brand">
          <BrandMark ariaLabel="CampusLoop home" href="/" />
          <span className="student-sidebar__label">PLACEMENT CELL</span>
          {isDrawerOpen ? navigationToggle : null}
        </div>
        <div className="student-profile-switcher">
          <span className="student-avatar tpc-avatar">{initials}</span>
          <span className="student-profile-switcher__copy">
            <strong>{coordinator.name}</strong>
            <small>{coordinator.role} · Preview mode</small>
          </span>
        </div>
        <nav aria-label="TPC workspace navigation" className="student-sidebar__nav">
          <div className="student-nav-group">
            <p className="student-nav-group__label">Placement operations</p>
            <Link
              aria-current={active === "overview" ? "page" : undefined}
              className={`student-nav-link${active === "overview" ? " is-active" : ""}`}
              onClick={closeMobileNavigation}
              to="/tpc/dashboard"
            >
              <LayoutDashboard aria-hidden="true" />
              <span>Overview</span>
            </Link>
            {operationsNavigation.map(({ section, label, icon: Icon }) => (
              <Link
                aria-current={active === section ? "page" : undefined}
                className={`student-nav-link${active === section ? " is-active" : ""}`}
                key={section}
                onClick={closeMobileNavigation}
                params={{ section }}
                to="/tpc/$section"
              >
                <Icon aria-hidden="true" />
                <span>{label}</span>
              </Link>
            ))}
          </div>
          <div className="student-nav-group">
            <p className="student-nav-group__label">Governance & insight</p>
            {governanceNavigation.map(({ section, label, icon: Icon }) => (
              <Link
                aria-current={active === section ? "page" : undefined}
                className={`student-nav-link${active === section ? " is-active" : ""}`}
                key={section}
                onClick={closeMobileNavigation}
                params={{ section }}
                to="/tpc/$section"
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
            onClick={closeMobileNavigation}
            params={{ section: "reports" }}
            to="/tpc/$section"
          >
            <ClipboardCheck aria-hidden="true" />
            <span>
              <strong>Placement cycle 2026–27</strong>
              <small>Keep campus hiring on track</small>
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
            <strong>TPC workspace</strong>
          </div>
          <div className="student-topbar__actions">
            <span className="student-topbar__mode">DEMO PREVIEW</span>
            <Link className="student-topbar__profile tpc-topbar-profile" to="/tpc/dashboard">
              <span className="student-avatar student-avatar--small tpc-avatar">{initials}</span>
              <span>{coordinator.name}</span>
              <BellRing aria-hidden="true" />
            </Link>
          </div>
        </header>
        <main className="student-content">
          <div className="student-content__inner">{children}</div>
        </main>
      </div>
    </div>
  );
}
