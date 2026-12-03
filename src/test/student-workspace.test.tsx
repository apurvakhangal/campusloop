import { QueryClient } from "@tanstack/react-query";
import {
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
  Outlet,
  RouterProvider,
} from "@tanstack/react-router";
import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";

import { StudentDashboardPage } from "@/components/student/student-dashboard-page";
import { StudentPeerLearningPage } from "@/components/student/student-community-pages";
import {
  StudentInterviewDebriefDetailPage,
  StudentInterviewDebriefsPage,
  StudentSubmitExperiencePage,
} from "@/components/student/student-interview-pages";
import {
  StudentMentorshipPage,
  StudentMockInterviewBookingPage,
} from "@/components/student/student-mentorship-pages";
import { StudentApplicationsPage } from "@/components/student/student-journey-pages";
import {
  StudentOpportunityDetailPage,
  StudentOpportunitiesPage,
} from "@/components/student/student-opportunities-pages";
import { StudentProfilePage } from "@/components/student/student-profile-page";
import { createStudentOnboardingDraft, saveStudentOnboardingDraft } from "@/lib/student-onboarding";
import {
  formatDashboardDate,
  getNextOpportunityDeadline,
  getRecommendedOpportunities,
} from "@/lib/student-dashboard";
import { resetStudentPortalState } from "@/lib/student-portal-state";

function renderStudentApp(path: string) {
  const rootRoute = createRootRoute({ component: Outlet });
  const routes = [
    createRoute({
      getParentRoute: () => rootRoute,
      path: "/student/dashboard",
      component: StudentDashboardPage,
    }),
    createRoute({
      getParentRoute: () => rootRoute,
      path: "/student/opportunities",
      component: StudentOpportunitiesPage,
    }),
    createRoute({
      getParentRoute: () => rootRoute,
      path: "/student/opportunities/$opportunityId",
      component: () => <StudentOpportunityDetailPage opportunityId="northstar-software-2027" />,
    }),
    createRoute({
      getParentRoute: () => rootRoute,
      path: "/student/applications",
      component: StudentApplicationsPage,
    }),
    createRoute({
      getParentRoute: () => rootRoute,
      path: "/student/notifications",
      component: () => <StudentDashboardPage />,
    }),
    createRoute({
      getParentRoute: () => rootRoute,
      path: "/student/interview-debriefs",
      component: StudentInterviewDebriefsPage,
    }),
    createRoute({
      getParentRoute: () => rootRoute,
      path: "/student/interview-debriefs/$debriefId",
      component: () => <StudentInterviewDebriefDetailPage debriefId="northstar-swe-2026" />,
    }),
    createRoute({
      getParentRoute: () => rootRoute,
      path: "/student/submit-experience",
      component: StudentSubmitExperiencePage,
    }),
    createRoute({
      getParentRoute: () => rootRoute,
      path: "/student/mentorship",
      component: StudentMentorshipPage,
    }),
    createRoute({
      getParentRoute: () => rootRoute,
      path: "/student/mentorship/book/$mentorId",
      component: () => <StudentMockInterviewBookingPage mentorId="meera-rao" />,
    }),
    createRoute({
      getParentRoute: () => rootRoute,
      path: "/student/peer-learning",
      component: StudentPeerLearningPage,
    }),
    createRoute({
      getParentRoute: () => rootRoute,
      path: "/student/resources",
      component: () => <StudentPeerLearningPage />,
    }),
    createRoute({
      getParentRoute: () => rootRoute,
      path: "/student/profile",
      component: StudentProfilePage,
    }),
  ];
  const router = createRouter({
    routeTree: rootRoute.addChildren(routes),
    context: { queryClient: new QueryClient() },
    history: createMemoryHistory({ initialEntries: [path] }),
  });
  return render(<RouterProvider router={router} />);
}

beforeEach(() => {
  window.sessionStorage.clear();
  resetStudentPortalState();
  const draft = createStudentOnboardingDraft("Asha Sharma", "asha@college.ac.in");
  saveStudentOnboardingDraft({
    ...draft,
    university: "Example University",
    degree: "Bachelor of Technology",
    branch: "Computer Science",
    graduationYear: "2027",
    cgpa: "8.4",
    step: 5,
  });
});

describe("Connected student workspace", () => {
  it("opens and closes the student navigation from the mobile menu", async () => {
    renderStudentApp("/student/dashboard");
    await screen.findByRole("navigation", { name: "Student workspace navigation" });

    const menuButton = screen.getByRole("button", { name: "Open student navigation" });
    expect(menuButton).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(menuButton);
    const closeButton = screen.getByRole("button", { name: "Close student navigation" });
    expect(closeButton).toHaveAttribute("aria-expanded", "true");

    fireEvent.click(closeButton);
    expect(screen.getByRole("button", { name: "Open student navigation" })).toHaveAttribute(
      "aria-expanded",
      "false",
    );
  });

  it("collapses and restores the student sidebar on desktop", async () => {
    const originalWidth = window.innerWidth;
    Object.defineProperty(window, "innerWidth", { configurable: true, value: 1280 });

    renderStudentApp("/student/dashboard");
    await screen.findByRole("navigation", { name: "Student workspace navigation" });

    const closeButton = screen.getByRole("button", { name: "Close student navigation" });
    expect(closeButton).toHaveAttribute("aria-expanded", "true");
    fireEvent.click(closeButton);

    expect(document.querySelector(".student-workspace")).toHaveClass("is-sidebar-collapsed");
    const openButton = screen.getByRole("button", { name: "Open student navigation" });
    expect(openButton).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(openButton);
    expect(screen.getByRole("button", { name: "Close student navigation" })).toHaveAttribute(
      "aria-expanded",
      "true",
    );

    Object.defineProperty(window, "innerWidth", { configurable: true, value: originalWidth });
  });

  it("uses the current date and treats expired drives as having no upcoming deadline", async () => {
    const futureDate = new Date(2027, 0, 1, 12);
    expect(formatDashboardDate(futureDate)).toBe("Friday, January 1");
    expect(getNextOpportunityDeadline(futureDate, [])).toBeUndefined();

    renderStudentApp("/student/dashboard");
    expect(
      await screen.findByText(`${formatDashboardDate(new Date())} · Your campus, in one loop`),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "CampusLoop home" })).toHaveAttribute("href", "/");
  });

  it("returns relevant opportunities and falls back when a track has no strong matches", () => {
    expect(
      getRecommendedOpportunities(["Software Development"]).map((opportunity) => opportunity.id),
    ).toContain("northstar-software-2027");
    expect(getRecommendedOpportunities(["Quantitative Finance"])).toHaveLength(5);
  });

  it("restores the saved student profile when the workspace mounts again", async () => {
    const firstRender = renderStudentApp("/student/dashboard");
    expect(await screen.findByText("Asha’s workspace")).toBeInTheDocument();

    firstRender.unmount();
    renderStudentApp("/student/dashboard");

    expect(await screen.findByText("Asha’s workspace")).toBeInTheDocument();
  });

  it("carries a demo application from an eligible drive into the application tracker", async () => {
    renderStudentApp("/student/opportunities/northstar-software-2027");

    expect(await screen.findByRole("heading", { name: "Software Engineer" })).toBeInTheDocument();
    expect(
      await screen.findByText(/Your profile appears to meet the listed academic criteria/),
    ).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Apply in preview/ }));

    expect(await screen.findByRole("status")).toHaveTextContent(
      "Demo application added to your tracker",
    );
    fireEvent.click(screen.getByRole("link", { name: "My applications" }));

    expect(
      await screen.findByRole("heading", { name: "Keep every application in view." }),
    ).toBeInTheDocument();
    expect(screen.getByText("Northstar Labs")).toBeInTheDocument();
    expect(screen.getAllByText("Application sent")).not.toHaveLength(0);
  });

  it("publishes a submitted experience into the debrief library preview", async () => {
    renderStudentApp("/student/submit-experience");

    fireEvent.change(await screen.findByLabelText("Company"), { target: { value: "SampleWorks" } });
    fireEvent.change(screen.getByLabelText("Role you interviewed for"), {
      target: { value: "Backend Engineer" },
    });
    fireEvent.change(screen.getByLabelText("What happened in each round?"), {
      target: { value: "Technical round — discussed API design and debugging." },
    });
    fireEvent.change(screen.getByLabelText("What would you tell a student preparing now?"), {
      target: { value: "Talk through trade-offs and clarify assumptions." },
    });
    fireEvent.click(screen.getByRole("button", { name: /Save debrief preview/ }));

    fireEvent.click(await screen.findByRole("link", { name: /Read the library/ }));

    expect(await screen.findByText("SampleWorks")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Backend Engineer" })).toBeInTheDocument();
  });

  it("saves a mentorship request and mock interview booking to the same workspace", async () => {
    renderStudentApp("/student/mentorship");

    fireEvent.change(
      await screen.findByLabelText("What would you like guidance on with Meera Rao?"),
      {
        target: { value: "I would love feedback on my portfolio." },
      },
    );
    fireEvent.click(screen.getByRole("button", { name: "Request guidance from Meera Rao" }));
    expect(
      await screen.findByText("Demo request saved in this tab. The mentor has not been contacted."),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole("link", { name: "Book a mock interview with Meera Rao" }));
    fireEvent.change(await screen.findByLabelText("Preferred date"), {
      target: { value: "2026-12-03" },
    });
    fireEvent.change(screen.getByLabelText("Preferred time"), {
      target: { value: "6:00 PM" },
    });
    fireEvent.change(screen.getByLabelText("What would you like to practice?"), {
      target: { value: "A product design interview." },
    });
    fireEvent.click(screen.getByRole("button", { name: /Save booking request/ }));
    fireEvent.click(await screen.findByRole("link", { name: /View requests & bookings/ }));

    expect(await screen.findByText("Guidance request · Meera Rao")).toBeInTheDocument();
    expect(screen.getByText("Mock interview · Meera Rao")).toBeInTheDocument();
  });

  it("keeps peer-group membership and shared discussion in the same preview", async () => {
    renderStudentApp("/student/peer-learning");

    fireEvent.click(await screen.findByRole("button", { name: "Join DSA Study Circle" }));
    fireEvent.change(screen.getByLabelText("Share with a group you’ve joined"), {
      target: { value: "dsa-study-circle" },
    });
    fireEvent.change(screen.getByLabelText("Question or thought"), {
      target: { value: "Would anyone like to compare graph practice plans?" },
    });
    fireEvent.click(screen.getByRole("button", { name: /Share in preview/ }));

    expect(
      await screen.findByText("Would anyone like to compare graph practice plans?"),
    ).toBeInTheDocument();
  });

  it("edits and saves onboarding preferences from the student profile", async () => {
    renderStudentApp("/student/profile");

    fireEvent.change(await screen.findByLabelText("GPA scale"), { target: { value: "4" } });
    fireEvent.change(screen.getByLabelText("Institutional roll / entry number (optional)"), {
      target: { value: "STU-2048" },
    });
    fireEvent.change(screen.getByLabelText("Target package tier"), {
      target: { value: "Dream tier · 30+ LPA" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Quantitative Finance" }));
    fireEvent.click(screen.getByRole("button", { name: "AWS Cloud Infrastructure" }));
    fireEvent.click(screen.getByRole("button", { name: "High-growth tech startups" }));
    fireEvent.click(screen.getByRole("button", { name: "System design rounds" }));
    fireEvent.click(screen.getByRole("checkbox", { name: /Make my profile discoverable/ }));
    fireEvent.click(screen.getByRole("button", { name: "Save profile" }));

    expect(await screen.findByRole("status")).toHaveTextContent(
      "Your demo profile was saved in this browser tab.",
    );
    const savedProfile = JSON.parse(
      window.sessionStorage.getItem("campusloop.student-onboarding.demo") ?? "{}",
    ) as Record<string, unknown>;
    expect(savedProfile).toMatchObject({
      cgpaScale: "4",
      studentId: "STU-2048",
      targetTier: "Dream tier · 30+ LPA",
      careerTracks: ["Quantitative Finance"],
      skills: ["AWS Cloud Infrastructure"],
      companyTypes: ["High-growth tech startups"],
      prepFocus: ["System design rounds"],
      discoverable: false,
    });
  });
});
