import { QueryClient } from "@tanstack/react-query";
import {
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
  Outlet,
  RouterProvider,
} from "@tanstack/react-router";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";
import { AlumniAvailabilityPage } from "@/components/alumni/alumni-availability-page";
import { AlumniBookingsPage } from "@/components/alumni/alumni-bookings-page";
import { AlumniDashboardPage } from "@/components/alumni/alumni-dashboard-page";
import { AlumniExperiencesPage } from "@/components/alumni/alumni-experiences-page";
import { AlumniProfilePage } from "@/components/alumni/alumni-profile-page";
import { AlumniRequestsPage } from "@/components/alumni/alumni-requests-page";
import { AlumniResourcesPage } from "@/components/alumni/alumni-resources-page";
import { resetAlumniPortalState, updateAlumniPortalState } from "@/lib/alumni-portal-state";

function renderAlumniApp(path = "/alumni/dashboard") {
  const rootRoute = createRootRoute({ component: Outlet });
  const dashboardRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/alumni/dashboard",
    component: AlumniDashboardPage,
  });
  const sectionRoutes = [
    createRoute({
      getParentRoute: () => rootRoute,
      path: "/alumni/profile",
      component: AlumniProfilePage,
    }),
    createRoute({
      getParentRoute: () => rootRoute,
      path: "/alumni/mentorship-requests",
      component: AlumniRequestsPage,
    }),
    createRoute({
      getParentRoute: () => rootRoute,
      path: "/alumni/availability",
      component: AlumniAvailabilityPage,
    }),
    createRoute({
      getParentRoute: () => rootRoute,
      path: "/alumni/bookings",
      component: AlumniBookingsPage,
    }),
    createRoute({
      getParentRoute: () => rootRoute,
      path: "/alumni/experiences",
      component: AlumniExperiencesPage,
    }),
    createRoute({
      getParentRoute: () => rootRoute,
      path: "/alumni/resources",
      component: AlumniResourcesPage,
    }),
  ];
  const router = createRouter({
    routeTree: rootRoute.addChildren([dashboardRoute, ...sectionRoutes]),
    context: { queryClient: new QueryClient() },
    history: createMemoryHistory({ initialEntries: [path] }),
  });
  return render(<RouterProvider router={router} />);
}

beforeEach(() => {
  window.sessionStorage.clear();
  resetAlumniPortalState();
});

describe("Alumni dashboard", () => {
  it("opens and closes the Alumni navigation from the mobile menu", async () => {
    renderAlumniApp();
    await screen.findByRole("heading", { name: "Welcome back, Kabir." });

    const menuButton = screen.getByRole("button", { name: "Open Alumni navigation" });
    expect(menuButton).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(menuButton);
    const closeButton = screen.getByRole("button", { name: "Close Alumni navigation" });
    expect(closeButton).toHaveAttribute("aria-expanded", "true");

    fireEvent.click(closeButton);
    expect(screen.getByRole("button", { name: "Open Alumni navigation" })).toHaveAttribute(
      "aria-expanded",
      "false",
    );
  });

  it("collapses and restores the Alumni sidebar on desktop", async () => {
    const originalWidth = window.innerWidth;
    Object.defineProperty(window, "innerWidth", { configurable: true, value: 1280 });

    renderAlumniApp();
    await screen.findByRole("heading", { name: "Welcome back, Kabir." });

    const closeButton = screen.getByRole("button", { name: "Close Alumni navigation" });
    expect(closeButton).toHaveAttribute("aria-expanded", "true");
    fireEvent.click(closeButton);

    expect(document.querySelector(".alumni-workspace")).toHaveClass("is-sidebar-collapsed");
    const openButton = screen.getByRole("button", { name: "Open Alumni navigation" });
    expect(openButton).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(openButton);
    expect(screen.getByRole("button", { name: "Close Alumni navigation" })).toHaveAttribute(
      "aria-expanded",
      "true",
    );

    Object.defineProperty(window, "innerWidth", { configurable: true, value: originalWidth });
  });

  it("renders the dashboard route, welcome details, and data-backed metrics", async () => {
    const appRouter = createRouter({
      routeTree,
      context: { queryClient: new QueryClient() },
    });
    expect(appRouter.matchRoutes("/alumni/dashboard").at(-1)?.routeId).toBe("/alumni/dashboard");

    renderAlumniApp();

    expect(
      await screen.findByRole("heading", { name: "Welcome back, Kabir." }),
    ).toBeInTheDocument();
    expect(screen.getByText(/Software Engineer at/)).toBeInTheDocument();
    expect(screen.getByRole("progressbar", { name: "Profile 86% complete" })).toBeInTheDocument();
    expect(screen.getByRole("group", { name: "Pending requests: 3" })).toBeInTheDocument();
    expect(screen.getByRole("group", { name: "Upcoming sessions: 2" })).toBeInTheDocument();
    expect(screen.getByRole("group", { name: "Completed sessions: 4" })).toBeInTheDocument();
    expect(screen.getByRole("group", { name: "Students mentored: 2" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "CampusLoop home" })).toHaveAttribute("href", "/");
  });

  it("uses the dedicated Alumni navigation to open the implemented workspace pages", async () => {
    renderAlumniApp();

    expect(
      await screen.findByRole("navigation", { name: "Alumni workspace navigation" }),
    ).toBeInTheDocument();
    fireEvent.click(screen.getByRole("link", { name: "Availability" }));

    expect(await screen.findByRole("heading", { name: "Your availability." })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("link", { name: "Interview Experiences" }));
    expect(
      await screen.findByRole("heading", { name: "Interview experiences." }),
    ).toBeInTheDocument();
    fireEvent.click(screen.getByRole("link", { name: "Resources" }));
    expect(
      await screen.findByRole("heading", { name: "Mentoring resources." }),
    ).toBeInTheDocument();
  });

  it("accepting a request decreases pending requests and adds an upcoming session", async () => {
    renderAlumniApp();
    await screen.findByRole("heading", { name: "Welcome back, Kabir." });

    fireEvent.click(screen.getByRole("button", { name: "Accept request from Aditi Shah" }));

    expect(screen.getByRole("group", { name: "Pending requests: 2" })).toBeInTheDocument();
    expect(screen.getByRole("group", { name: "Upcoming sessions: 3" })).toBeInTheDocument();
    expect(screen.getByText("accepted")).toBeInTheDocument();
    expect(screen.getAllByText("Aditi Shah")).toHaveLength(2);
    expect(screen.getAllByText("Mentorship request accepted")).toHaveLength(2);
  });

  it("declining a request decreases pending requests without adding a session", async () => {
    renderAlumniApp();
    await screen.findByRole("heading", { name: "Welcome back, Kabir." });

    fireEvent.click(screen.getByRole("button", { name: "Decline request from Rohan Desai" }));

    expect(screen.getByRole("group", { name: "Pending requests: 2" })).toBeInTheDocument();
    expect(screen.getByRole("group", { name: "Upcoming sessions: 2" })).toBeInTheDocument();
    expect(screen.getByText("declined")).toBeInTheDocument();
  });

  it("renders upcoming sessions and shows an empty state when none are scheduled", async () => {
    renderAlumniApp();

    expect(await screen.findByText("Priya Nair")).toBeInTheDocument();
    expect(
      within(screen.getByRole("region", { name: "Upcoming sessions" })).getByText("Mock interview"),
    ).toBeInTheDocument();
    expect(
      within(screen.getByRole("region", { name: "Upcoming sessions" })).getAllByText("Confirmed"),
    ).toHaveLength(2);

    updateAlumniPortalState((current) => ({ ...current, sessions: [] }));
    expect(
      await screen.findByText(
        "No upcoming sessions. Accepted mentorship requests will show up here.",
      ),
    ).toBeInTheDocument();
  });

  it("filters requests and keeps accept and decline actions available on the full requests page", async () => {
    renderAlumniApp("/alumni/mentorship-requests");
    expect(
      await screen.findByRole("heading", { name: "Mentorship requests." }),
    ).toBeInTheDocument();
    expect(screen.getAllByRole("article")).toHaveLength(3);

    fireEvent.click(screen.getByRole("button", { name: /Pending 3/ }));
    fireEvent.click(screen.getByRole("button", { name: "Accept request from Aditi Shah" }));
    expect(screen.getByRole("button", { name: "Accepted 1" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Accepted 1" }));
    expect(screen.getByText("Aditi Shah")).toBeInTheDocument();
    expect(screen.queryByText("Rohan Desai")).not.toBeInTheDocument();
  });

  it("saves profile edits and reflects the updated name and completion on the dashboard", async () => {
    renderAlumniApp("/alumni/profile");
    expect(await screen.findByRole("heading", { name: "My Alumni profile." })).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText("Full name"), {
      target: { value: "Aarav Kulkarni" },
    });
    fireEvent.change(screen.getByLabelText("A little about your journey"), {
      target: { value: "I enjoy helping students practice technical interviews." },
    });
    fireEvent.click(screen.getByRole("button", { name: "Save profile" }));
    expect(await screen.findByRole("status")).toHaveTextContent(
      "Your Alumni profile was saved in this browser tab.",
    );

    fireEvent.click(screen.getByRole("link", { name: "Overview" }));
    expect(
      await screen.findByRole("heading", { name: "Welcome back, Aarav." }),
    ).toBeInTheDocument();
    expect(screen.getByRole("progressbar", { name: "Profile 100% complete" })).toBeInTheDocument();
  });

  it("adds weekly availability and derives the current availability summary", async () => {
    renderAlumniApp("/alumni/availability");
    expect(await screen.findByRole("heading", { name: "Your availability." })).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText("Day of the week"), { target: { value: "Monday" } });
    fireEvent.change(screen.getByLabelText("Start time"), { target: { value: "09:00" } });
    fireEvent.click(screen.getByRole("button", { name: "Add weekly time" }));

    expect(await screen.findByText("3 openings this week")).toBeInTheDocument();
    expect(screen.getByText("Monday", { selector: "strong" })).toBeInTheDocument();
  });

  it("moves an upcoming booking into completed session history", async () => {
    renderAlumniApp("/alumni/bookings");
    expect(await screen.findByRole("heading", { name: "Your bookings." })).toBeInTheDocument();
    fireEvent.click(
      within(screen.getByRole("article", { name: "Mock interview with Priya Nair" })).getByRole(
        "button",
        { name: "Mark completed" },
      ),
    );

    expect(await screen.findByText("Vihaan Patel")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Completed 5/ }));
    expect(screen.getByText("Priya Nair")).toBeInTheDocument();
  });

  it("saves an interview experience in the Alumni preview", async () => {
    renderAlumniApp("/alumni/experiences");
    expect(
      await screen.findByRole("heading", { name: "Interview experiences." }),
    ).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText("Company"), { target: { value: "Northstar Labs" } });
    fireEvent.change(screen.getByLabelText("Role"), { target: { value: "Software Engineer" } });
    fireEvent.change(screen.getByLabelText("Interview rounds"), {
      target: { value: "Technical interview — data structures" },
    });
    fireEvent.change(screen.getByLabelText("What would you tell a student preparing now?"), {
      target: { value: "Explain your thinking as you solve the problem." },
    });
    fireEvent.click(screen.getByRole("button", { name: "Save experience" }));

    expect(await screen.findByRole("status")).toHaveTextContent(
      "Your interview experience is now saved in this browser tab.",
    );
    expect(screen.getByText("Explain your thinking as you solve the problem.")).toBeInTheDocument();
  });

  it("lets alumni find and save mentoring resources", async () => {
    renderAlumniApp("/alumni/resources");
    expect(
      await screen.findByRole("heading", { name: "Mentoring resources." }),
    ).toBeInTheDocument();
    fireEvent.click(
      within(
        screen.getByRole("article", {
          name: "Mentoring resource: A calm, practical resume review checklist",
        }),
      ).getByRole("button", { name: "Save" }),
    );
    expect(screen.getAllByRole("button", { name: "Saved" }).length).toBe(1);
    fireEvent.change(screen.getByRole("searchbox", { name: "Search mentoring resources" }), {
      target: { value: "technical" },
    });
    const results = within(screen.getByRole("region", { name: "Mentoring resource results" }));
    expect(
      results.getByRole("heading", { name: "Talking through a technical problem" }),
    ).toBeInTheDocument();
    expect(
      results.queryByRole("heading", { name: "A calm, practical resume review checklist" }),
    ).not.toBeInTheDocument();
  });
});
