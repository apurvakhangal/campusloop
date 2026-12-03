import { QueryClient } from "@tanstack/react-query";
import {
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
  Outlet,
  RouterProvider,
  useParams,
} from "@tanstack/react-router";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";
import { TpcDashboardPage } from "@/components/tpc/tpc-dashboard-page";
import { TpcSectionPage } from "@/components/tpc/tpc-section-page";
import { getTpcOverviewMetrics, tpcDashboardData } from "@/lib/tpc-portal-data";
import { resetTpcPortalState } from "@/lib/tpc-portal-state";

function TpcSectionTestRoute() {
  const params = useParams({ strict: false });
  const section = typeof params.section === "string" ? params.section : "";
  return <TpcSectionPage section={section} />;
}

function renderTpcApp(path = "/tpc/dashboard", data?: typeof tpcDashboardData) {
  const rootRoute = createRootRoute({ component: Outlet });
  const dashboardRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/tpc/dashboard",
    component: () => (data ? <TpcDashboardPage data={data} /> : <TpcDashboardPage />),
  });
  const sectionRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/tpc/$section",
    component: TpcSectionTestRoute,
  });
  const router = createRouter({
    routeTree: rootRoute.addChildren([dashboardRoute, sectionRoute]),
    context: { queryClient: new QueryClient() },
    history: createMemoryHistory({ initialEntries: [path] }),
  });
  return render(<RouterProvider router={router} />);
}

async function openTpcSection(navigationLabel: string, pageTitle: string) {
  renderTpcApp();
  await screen.findByRole("heading", { name: "Welcome back, Rhea." });
  fireEvent.click(screen.getByRole("link", { name: navigationLabel }));
  await screen.findByRole("heading", { name: pageTitle });
}

beforeEach(() => {
  cleanup();
  window.sessionStorage.clear();
  resetTpcPortalState();
});

describe("TPC dashboard", () => {
  it("opens and closes the TPC navigation from the mobile menu", async () => {
    renderTpcApp();
    await screen.findByRole("heading", { name: "Welcome back, Rhea." });

    const menuButton = screen.getByRole("button", { name: "Open TPC navigation" });
    expect(menuButton).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(menuButton);
    const closeButton = screen.getByRole("button", { name: "Close TPC navigation" });
    expect(closeButton).toHaveAttribute("aria-expanded", "true");

    fireEvent.click(closeButton);
    expect(screen.getByRole("button", { name: "Open TPC navigation" })).toHaveAttribute(
      "aria-expanded",
      "false",
    );
  });

  it("collapses and restores the TPC sidebar on desktop", async () => {
    const originalWidth = window.innerWidth;
    Object.defineProperty(window, "innerWidth", { configurable: true, value: 1280 });

    renderTpcApp();
    await screen.findByRole("heading", { name: "Welcome back, Rhea." });

    const closeButton = screen.getByRole("button", { name: "Close TPC navigation" });
    expect(closeButton).toHaveAttribute("aria-expanded", "true");
    fireEvent.click(closeButton);

    expect(document.querySelector(".tpc-workspace")).toHaveClass("is-sidebar-collapsed");
    const openButton = screen.getByRole("button", { name: "Open TPC navigation" });
    expect(openButton).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(openButton);
    expect(screen.getByRole("button", { name: "Close TPC navigation" })).toHaveAttribute(
      "aria-expanded",
      "true",
    );

    Object.defineProperty(window, "innerWidth", { configurable: true, value: originalWidth });
  });

  it("matches the dashboard route and renders the coordinator welcome", async () => {
    const appRouter = createRouter({
      routeTree,
      context: { queryClient: new QueryClient() },
    });
    expect(appRouter.matchRoutes("/tpc/dashboard").at(-1)?.routeId).toBe("/tpc/dashboard");

    renderTpcApp();

    expect(await screen.findByRole("heading", { name: "Welcome back, Rhea." })).toBeInTheDocument();
    expect(screen.getByText("Training & Placement Coordinator")).toBeInTheDocument();
    expect(screen.getByText("2026–27 placement cycle")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "CampusLoop home" })).toHaveAttribute("href", "/");
  });

  it("derives placement metrics from the dashboard data", async () => {
    const metrics = getTpcOverviewMetrics(tpcDashboardData);
    renderTpcApp();
    await screen.findByRole("heading", { name: "Welcome back, Rhea." });

    expect(metrics).toEqual({
      registeredStudents: 248,
      activeDrives: 5,
      placedStudents: 42,
      shortlistedStudents: 86,
      applicationsInProgress: 173,
      participatingCompanies: 12,
    });
    expect(screen.getByRole("group", { name: "Registered students: 248" })).toBeInTheDocument();
    expect(screen.getByRole("group", { name: "Active placement drives: 5" })).toBeInTheDocument();
    expect(screen.getByRole("group", { name: "Students placed: 42" })).toBeInTheDocument();
    expect(screen.getByRole("group", { name: "Students shortlisted: 86" })).toBeInTheDocument();
    expect(
      screen.getByRole("group", { name: "Applications in progress: 173" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("group", { name: "Companies participating: 12" })).toBeInTheDocument();
  });

  it("renders active drive details and a working destination link", async () => {
    renderTpcApp();
    await screen.findByRole("heading", { name: "Welcome back, Rhea." });

    const drives = screen.getByRole("region", { name: "Active placement drives" });
    expect(within(drives).getAllByRole("article")).toHaveLength(5);
    expect(within(drives).getByText("Northstar Labs")).toBeInTheDocument();
    expect(within(drives).getByText("Software Engineer")).toBeInTheDocument();
    expect(
      within(drives).getByRole("link", { name: "View Northstar Labs drive details" }),
    ).toHaveAttribute("href", "/tpc/drives");
  });

  it("shows future deadlines for each placement milestone type", async () => {
    renderTpcApp();
    await screen.findByRole("heading", { name: "Welcome back, Rhea." });

    const deadlines = screen.getByRole("region", { name: "Upcoming deadlines" });
    expect(
      within(deadlines).getByText("Pre-placement talk", { selector: "strong" }),
    ).toBeInTheDocument();
    expect(
      within(deadlines).getByText("Application deadline · Northstar Labs"),
    ).toBeInTheDocument();
    expect(within(deadlines).getByText("Assessment · Cloudharbor")).toBeInTheDocument();
    expect(within(deadlines).getByText("Interview · Summit & Co.")).toBeInTheDocument();
    expect(
      within(deadlines).getByText("Shortlist announcement · Meridian Pay"),
    ).toBeInTheDocument();
    expect(
      within(deadlines)
        .getAllByRole("time")
        .every((time) => {
          const dateTime = time.getAttribute("datetime");
          return dateTime !== null && new Date(dateTime).getTime() > Date.now();
        }),
    ).toBe(true);
  });

  it("renders pending tasks linked to valid workspace destinations", async () => {
    renderTpcApp();
    await screen.findByRole("heading", { name: "Welcome back, Rhea." });

    const tasks = screen.getByRole("region", { name: "Pending tasks" });
    expect(
      within(tasks).getByRole("link", { name: /Verify interview experiences/ }),
    ).toHaveAttribute("href", "/tpc/experience-verification");
    expect(within(tasks).getByRole("link", { name: /Review recruiter forms/ })).toHaveAttribute(
      "href",
      "/tpc/recruiter-forms",
    );
    expect(
      within(tasks).getByRole("link", { name: /Publish placement announcement/ }),
    ).toHaveAttribute("href", "/tpc/announcements");
    expect(
      within(tasks).getByRole("link", { name: /Update recruitment round results/ }),
    ).toHaveAttribute("href", "/tpc/shortlists");
  });

  it("provides navigation and functional quick-action destinations", async () => {
    renderTpcApp();
    await screen.findByRole("heading", { name: "Welcome back, Rhea." });

    const navigation = screen.getByRole("navigation", { name: "TPC workspace navigation" });
    expect(within(navigation).getByRole("link", { name: "Companies" })).toHaveAttribute(
      "href",
      "/tpc/companies",
    );
    expect(
      within(navigation).getByRole("link", { name: "Shortlists & Recruitment" }),
    ).toHaveAttribute("href", "/tpc/shortlists");
    expect(within(navigation).getByRole("link", { name: "Compliance" })).toHaveAttribute(
      "href",
      "/tpc/compliance",
    );
    expect(screen.getByRole("link", { name: "Create placement drive" })).toHaveAttribute(
      "href",
      "/tpc/drives",
    );
    expect(screen.getByRole("link", { name: "View applications" })).toHaveAttribute(
      "href",
      "/tpc/applications",
    );

    fireEvent.click(screen.getByRole("link", { name: "Add company" }));
    expect(
      await screen.findByRole("heading", { name: "Companies & recruiters." }),
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Add company" })).toBeInTheDocument();
  });

  it("shows explicit empty states when no drives, deadlines, activity, or tasks exist", async () => {
    renderTpcApp("/tpc/dashboard", {
      ...tpcDashboardData,
      drives: [],
      applications: [],
      rounds: [],
      announcements: [],
      interviewExperiences: [],
      recruiterForms: [],
      deadlines: [],
      activities: [],
      tasks: [],
    });
    await screen.findByRole("heading", { name: "Welcome back, Rhea." });

    expect(screen.getByText(/No active placement drives/)).toBeInTheDocument();
    expect(screen.getByText(/No upcoming deadlines/)).toBeInTheDocument();
    expect(screen.getByText(/No recent placement activity/)).toBeInTheDocument();
    expect(screen.getByText(/No pending tasks/)).toBeInTheDocument();
  });

  it.each([
    ["Companies", "Companies & recruiters."],
    ["Placement Drives", "Placement drives."],
    ["Applications", "Student applications."],
    ["Shortlists & Recruitment", "Shortlists & recruitment."],
    ["Announcements", "Placement announcements."],
    ["Experience Verification", "Interview experience verification."],
    ["Recruiter Forms", "Recruiter forms."],
    ["Compliance", "Placement compliance."],
    ["Reports & Analytics", "Placement reports & analytics."],
  ])("renders a working management page for %s", async (navigationLabel, title) => {
    await openTpcSection(navigationLabel, title);

    expect(screen.getByRole("heading", { name: title })).toBeInTheDocument();
    expect(
      screen.queryByText("This workspace is not part of the current dashboard task."),
    ).not.toBeInTheDocument();
    expect(
      screen.getByRole("navigation", { name: "TPC workspace navigation" }),
    ).toBeInTheDocument();
  });

  it("adds a company and creates a placement drive with tab-local persistence", async () => {
    await openTpcSection("Companies", "Companies & recruiters.");

    fireEvent.click(screen.getByRole("button", { name: "Add company" }));
    fireEvent.change(screen.getByLabelText("Company name"), {
      target: { value: "Juniper Systems" },
    });
    fireEvent.change(screen.getByLabelText("Sector"), { target: { value: "Technology" } });
    fireEvent.change(screen.getByLabelText("Recruiter contact"), {
      target: { value: "Ravi Shah" },
    });
    fireEvent.change(screen.getByLabelText("Recruiter email"), {
      target: { value: "ravi@juniper.example" },
    });
    fireEvent.click(screen.getAllByRole("button", { name: "Add company" })[1]!);

    expect(await screen.findByRole("heading", { name: "Juniper Systems" })).toBeInTheDocument();
    const savedState = JSON.parse(
      window.sessionStorage.getItem("campusloop.tpc-portal.demo") ?? "{}",
    ) as typeof tpcDashboardData;
    expect(savedState.companies.some((company) => company.name === "Juniper Systems")).toBe(true);

    fireEvent.click(screen.getByRole("link", { name: "Placement Drives" }));
    expect(await screen.findByRole("heading", { name: "Placement drives." })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Create placement drive" }));
    fireEvent.change(screen.getByLabelText("Company"), {
      target: {
        value: savedState.companies.find((company) => company.name === "Juniper Systems")?.id,
      },
    });
    fireEvent.change(screen.getByLabelText("Job role"), { target: { value: "Platform Engineer" } });
    fireEvent.change(screen.getByLabelText("Role overview"), {
      target: { value: "Build reliable services with a collaborative team." },
    });
    fireEvent.click(screen.getByRole("button", { name: "Publish drive" }));

    expect(await screen.findByRole("heading", { name: "Platform Engineer" })).toBeInTheDocument();
    expect(
      screen.getByText("Juniper Systems · Platform Engineer is now open in this preview."),
    ).toBeInTheDocument();
    const stateAfterDrive = JSON.parse(
      window.sessionStorage.getItem("campusloop.tpc-portal.demo") ?? "{}",
    ) as typeof tpcDashboardData;
    expect(
      stateAfterDrive.drives.some(
        (drive) => drive.company === "Juniper Systems" && drive.role === "Platform Engineer",
      ),
    ).toBe(true);
  });

  it("updates application outcomes and reflects the changes in overview metrics", async () => {
    await openTpcSection("Applications", "Student applications.");

    const status = await screen.findByRole("combobox", {
      name: "Update status for Aarav Patil application-1",
    });
    fireEvent.change(status, { target: { value: "offered" } });
    fireEvent.click(screen.getByRole("link", { name: "Overview" }));

    expect(await screen.findByRole("group", { name: "Students placed: 43" })).toBeInTheDocument();
    expect(screen.getByRole("group", { name: "Students shortlisted: 85" })).toBeInTheDocument();
    expect(
      screen.getByRole("group", { name: "Applications in progress: 172" }),
    ).toBeInTheDocument();
  });

  it("schedules recruitment rounds and updates completed round results", async () => {
    await openTpcSection("Shortlists & Recruitment", "Shortlists & recruitment.");

    fireEvent.click(screen.getByRole("button", { name: "Add recruitment round" }));
    fireEvent.change(screen.getByLabelText("Placement drive"), {
      target: { value: "drive-northstar-software-2027" },
    });
    fireEvent.change(screen.getByLabelText("Round name"), { target: { value: "Final interview" } });
    fireEvent.click(screen.getByRole("button", { name: "Save round" }));

    expect(await screen.findByText("Final interview")).toBeInTheDocument();
    const scheduledRound = screen.getByText("Final interview").closest("article");
    if (!scheduledRound) throw new Error("The new recruitment round was not rendered.");
    fireEvent.click(within(scheduledRound).getByRole("button", { name: "Mark complete" }));
    expect(
      within(scheduledRound).getByRole("button", { name: "Update results" }),
    ).toBeInTheDocument();
    fireEvent.click(within(scheduledRound).getByRole("button", { name: "Update results" }));
    expect(within(scheduledRound).getByText("Results updated")).toBeInTheDocument();
  });

  it("publishes announcements, verifies experiences, and reviews recruiter forms", async () => {
    await openTpcSection("Announcements", "Placement announcements.");

    fireEvent.change(screen.getByLabelText("Announcement title"), {
      target: { value: "Interview preparation clinic" },
    });
    fireEvent.change(screen.getByLabelText("Message"), {
      target: { value: "Join the placement team for a practical interview preparation session." },
    });
    fireEvent.change(screen.getByLabelText("Save as"), { target: { value: "published" } });
    fireEvent.click(screen.getByRole("button", { name: "Publish announcement" }));
    const announcementHeading = await screen.findByRole("heading", {
      name: "Interview preparation clinic",
    });
    const announcementCard = announcementHeading.closest("article");
    if (!announcementCard) throw new Error("The new announcement card was not rendered.");
    expect(within(announcementCard).getByText("Published")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("link", { name: "Experience Verification" }));
    const experience = await screen.findByRole("heading", { name: "Northstar Labs" });
    const experienceCard = experience.closest("article");
    if (!experienceCard) throw new Error("The interview experience card was not rendered.");
    fireEvent.click(within(experienceCard).getByRole("button", { name: "Verify" }));
    fireEvent.change(screen.getByLabelText("Review status"), { target: { value: "verified" } });
    const verifiedExperience = screen.getByText(/Aditi Shah/).closest("article");
    if (!verifiedExperience) throw new Error("The verified experience was not rendered.");
    expect(within(verifiedExperience).getByText("verified")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("link", { name: "Recruiter Forms" }));
    await screen.findByRole("heading", { name: "Recruiter forms." });
    const formHeading = await screen.findByRole("heading", { name: "Northstar Labs" });
    const formCard = formHeading.closest("article");
    if (!formCard) throw new Error("The recruiter form card was not rendered.");
    fireEvent.click(within(formCard).getByRole("button", { name: "Approve form" }));
    fireEvent.change(screen.getByLabelText("Form status"), { target: { value: "approved" } });
    const approvedHeading = await screen.findByRole("heading", { name: "Northstar Labs" });
    const approvedCard = approvedHeading.closest("article");
    if (!approvedCard) throw new Error("The approved recruiter form was not rendered.");
    expect(within(approvedCard).getByText("approved")).toBeInTheDocument();
  });

  it("updates compliance tasks and exposes a downloadable placement report", async () => {
    await openTpcSection("Compliance", "Placement compliance.");

    fireEvent.click(screen.getAllByRole("button", { name: "Mark complete" })[0]!);
    expect(screen.getByText("2 of 4 items complete")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("link", { name: "Reports & Analytics" }));
    expect(
      await screen.findByRole("heading", { name: "Placement reports & analytics." }),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Download drive report" })).toHaveAttribute(
      "href",
      expect.stringContaining("data:text/csv"),
    );
    expect(
      screen.getByRole("region", { name: "Placement cycle report metrics" }),
    ).toBeInTheDocument();
  });
});
