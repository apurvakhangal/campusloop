import { type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import {
  Bell,
  BookOpenCheck,
  BriefcaseBusiness,
  CalendarDays,
  ChevronDown,
  CircleHelp,
  GraduationCap,
  LayoutDashboard,
  Menu,
  MessageCircle,
  Search,
  UserRound,
  UsersRound,
  X,
} from "lucide-react";

import { BrandMark } from "@/components/common/brand-mark";
import { useWorkspaceNavigation } from "@/hooks/use-workspace-navigation";
import { useStudentOnboardingProfile } from "@/hooks/use-student-onboarding-profile";
import { notifications } from "@/lib/student-portal-data";
import { useStudentPortalState } from "@/lib/student-portal-state";

const navigation = [
  {
    label: "Your workspace",
    items: [
      { label: "Overview", to: "/student/dashboard", icon: LayoutDashboard },
      { label: "Placement drives", to: "/student/opportunities", icon: BriefcaseBusiness },
      { label: "My applications", to: "/student/applications", icon: CalendarDays },
      { label: "Notifications", to: "/student/notifications", icon: Bell },
    ],
  },
  {
    label: "Prepare & connect",
    items: [
      { label: "Interview debriefs", to: "/student/interview-debriefs", icon: BookOpenCheck },
      { label: "Mentorship", to: "/student/mentorship", icon: MessageCircle },
      { label: "Peer learning", to: "/student/peer-learning", icon: UsersRound },
      { label: "Resources", to: "/student/resources", icon: BookOpenCheck },
    ],
  },
];

export function StudentWorkspaceLayout({
  active,
  children,
}: {
  active: string;
  children: ReactNode;
}) {
  const { isDrawerOpen, isDesktopCollapsed, isExpanded, toggleNavigation, closeMobileNavigation } =
    useWorkspaceNavigation();
  const { state, persistenceWarning } = useStudentPortalState();
  const profile = useStudentOnboardingProfile();
  const unreadCount = notifications.filter(
    (item) => !state.readNotificationIds.includes(item.id),
  ).length;
  const displayName = profile?.fullName.split(" ")[0] || "Student";
  const initials =
    profile?.fullName
      .split(/\s+/)
      .map((part) => part[0])
      .slice(0, 2)
      .join("")
      .toUpperCase() || "CL";
  const navigationToggle = (
    <button
      aria-label={`${isExpanded === undefined ? "Toggle" : isExpanded ? "Close" : "Open"} student navigation`}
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
    <div className={`student-workspace${isDesktopCollapsed ? " is-sidebar-collapsed" : ""}`}>
      {isDrawerOpen ? (
        <button
          aria-controls="student-workspace-navigation"
          aria-label="Dismiss student navigation overlay"
          className="student-sidebar-scrim"
          onClick={closeMobileNavigation}
          type="button"
        />
      ) : null}
      <aside
        className={`student-sidebar${isDrawerOpen ? " is-open" : ""}`}
        id="student-workspace-navigation"
      >
        <div className="student-sidebar__brand">
          <BrandMark ariaLabel="CampusLoop home" href="/" />
          <span className="student-sidebar__label">STUDENT SPACE</span>
          {isDrawerOpen ? navigationToggle : null}
        </div>
        <div className="student-profile-switcher">
          <span className="student-avatar">{initials}</span>
          <span className="student-profile-switcher__copy">
            <strong>{displayName}’s workspace</strong>
            <small>Student · Preview mode</small>
          </span>
          <ChevronDown aria-hidden="true" />
        </div>
        <nav aria-label="Student workspace navigation" className="student-sidebar__nav">
          {navigation.map((group) => (
            <div className="student-nav-group" key={group.label}>
              <p className="student-nav-group__label">{group.label}</p>
              {group.items.map(({ label, to, icon: Icon }) => (
                <Link
                  aria-current={active === to ? "page" : undefined}
                  className={`student-nav-link${active === to ? " is-active" : ""}`}
                  key={to}
                  onClick={closeMobileNavigation}
                  to={to}
                >
                  <Icon aria-hidden="true" />
                  <span>{label}</span>
                  {to === "/student/notifications" && unreadCount > 0 ? (
                    <span className="student-nav-link__count">{unreadCount}</span>
                  ) : null}
                </Link>
              ))}
            </div>
          ))}
        </nav>
        <div className="student-sidebar__bottom">
          <Link className="student-nav-link" to="/student/profile" onClick={closeMobileNavigation}>
            <UserRound aria-hidden="true" />
            <span>My profile</span>
          </Link>
          <Link
            className="student-sidebar-help"
            to="/student/resources"
            onClick={closeMobileNavigation}
          >
            <CircleHelp aria-hidden="true" />
            <span>
              <strong>Need a little help?</strong>
              <small>Browse student resources</small>
            </span>
          </Link>
          <Link className="student-sidebar__home" to="/">
            Back to CampusLoop home <GraduationCap aria-hidden="true" />
          </Link>
        </div>
      </aside>
      <div className="student-workspace__main">
        <header className="student-topbar">
          {!isDrawerOpen ? navigationToggle : null}
          <div className="student-topbar__context">
            <span>CampusLoop</span>
            <span aria-hidden="true">/</span>
            <strong>Student workspace</strong>
          </div>
          <div className="student-topbar__actions">
            <Link
              aria-label={`Notifications${unreadCount ? `, ${unreadCount} unread` : ""}`}
              className="student-icon-button student-topbar__notifications"
              to="/student/notifications"
            >
              <Bell aria-hidden="true" />
              {unreadCount ? <span className="student-notification-dot" /> : null}
            </Link>
            <span className="student-topbar__mode">DEMO PREVIEW</span>
            <Link className="student-topbar__profile" to="/student/profile">
              <span className="student-avatar student-avatar--small">{initials}</span>
              <span>{displayName}</span>
              <ChevronDown aria-hidden="true" />
            </Link>
          </div>
        </header>
        <main className="student-content">
          {persistenceWarning ? (
            <p className="student-storage-warning" role="status">
              {persistenceWarning}
            </p>
          ) : null}
          <div className="student-content__inner">{children}</div>
        </main>
      </div>
    </div>
  );
}

export function StudentPageHeading({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow: string;
  title: string;
  description: string;
  action?: ReactNode;
}) {
  return (
    <div className="student-page-heading">
      <div>
        <p className="student-eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="student-page-heading__description">{description}</p>
      </div>
      {action ? <div className="student-page-heading__action">{action}</div> : null}
    </div>
  );
}

export function StudentDemoNotice({ children }: { children: ReactNode }) {
  return (
    <p className="student-demo-notice">
      <span aria-hidden="true">✦</span> {children}
    </p>
  );
}

export function StudentSearch({
  value,
  onChange,
  placeholder,
  label = "Search",
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  label?: string;
}) {
  return (
    <label className="student-search">
      <Search aria-hidden="true" />
      <span className="sr-only">{label}</span>
      <input
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        type="search"
        value={value}
      />
    </label>
  );
}
