import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it.each([
    ["/signup", "/signup"],
    ["/login", "/login"],
    ["/forgot-password", "/forgot-password"],
    ["/onboarding", "/onboarding"],
    ["/student/dashboard", "/student/dashboard"],
    ["/student/opportunities", "/student/opportunities"],
    ["/student/opportunities/northstar-software-2027", "/student/opportunities/$opportunityId"],
    ["/student/applications", "/student/applications"],
    ["/student/notifications", "/student/notifications"],
    ["/student/interview-debriefs", "/student/interview-debriefs"],
    ["/student/interview-debriefs/northstar-swe-2026", "/student/interview-debriefs/$debriefId"],
    ["/student/submit-experience", "/student/submit-experience"],
    ["/student/mentorship", "/student/mentorship"],
    ["/student/mentorship/book/kabir-kapoor", "/student/mentorship/book/$mentorId"],
    ["/student/peer-learning", "/student/peer-learning"],
    ["/student/resources", "/student/resources"],
    ["/student/profile", "/student/profile"],
    ["/tpc/dashboard", "/tpc/dashboard"],
    ["/tpc/companies", "/tpc/$section"],
    ["/tpc/drives", "/tpc/$section"],
    ["/tpc/applications", "/tpc/$section"],
    ["/tpc/shortlists", "/tpc/$section"],
    ["/tpc/announcements", "/tpc/$section"],
    ["/tpc/experience-verification", "/tpc/$section"],
    ["/tpc/recruiter-forms", "/tpc/$section"],
    ["/tpc/compliance", "/tpc/$section"],
    ["/tpc/reports", "/tpc/$section"],
  ])("matches the workspace route %s", (path, routeId) => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes(path);

    expect(matches.at(-1)?.routeId).toBe(routeId);
  });
});
