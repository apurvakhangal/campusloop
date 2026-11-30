import { ArrowUpRight } from "lucide-react";

import { BrandMark } from "@/components/common/brand-mark";

const footerGroups = [
  {
    title: "Explore",
    links: [
      { label: "Placement opportunities", href: "#opportunities" },
      { label: "Application tracking", href: "#opportunities" },
      { label: "Interview preparation", href: "#interview-prep" },
    ],
  },
  {
    title: "People",
    links: [
      { label: "Mentor connect", href: "#mentorship" },
      { label: "Peer learning", href: "#peer-learning" },
      { label: "Campus community", href: "#community" },
    ],
  },
  {
    title: "CampusLoop",
    links: [
      { label: "How it works", href: "#how-it-works" },
      { label: "Get started", href: "/signup" },
    ],
  },
  {
    title: "Workspaces",
    links: [
      { label: "Student Space", href: "/student/dashboard" },
      { label: "Alumni & Mentor Space", href: "/alumni/dashboard" },
      { label: "TPC Workspace", href: "/tpc/dashboard" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-container">
        <div className="site-footer__main">
          <div className="site-footer__brand">
            <BrandMark />
            <p>One campus. Many paths. A little more support along the way.</p>
            <a className="footer-top-link" href="#top">
              Back to the top <ArrowUpRight aria-hidden="true" />
            </a>
          </div>
          {footerGroups.map((group) => (
            <div className="site-footer__group" key={group.title}>
              <h2>{group.title}</h2>
              <ul>
                {group.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="site-footer__bottom">
          <p>© 2026 CampusLoop. Built for the people behind every placement journey.</p>
          <p>Made for campus, with care.</p>
        </div>
      </div>
    </footer>
  );
}
