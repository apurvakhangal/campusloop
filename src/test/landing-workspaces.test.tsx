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
import { describe, expect, it } from "vitest";

import { FeatureShowcase } from "@/components/marketing/feature-showcase";
import { WorkspacePicker } from "@/components/marketing/workspace-picker";

function renderWorkspacePicker() {
  const rootRoute = createRootRoute({ component: Outlet });
  const landingRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/",
    component: WorkspacePicker,
  });
  const studentRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/student/dashboard",
    component: () => <h1>Student workspace destination</h1>,
  });
  const alumniRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/alumni/dashboard",
    component: () => <h1>Alumni workspace destination</h1>,
  });
  const tpcRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/tpc/dashboard",
    component: () => <h1>TPC workspace destination</h1>,
  });
  const router = createRouter({
    routeTree: rootRoute.addChildren([landingRoute, studentRoute, alumniRoute, tpcRoute]),
    context: { queryClient: new QueryClient() },
    history: createMemoryHistory({ initialEntries: ["/"] }),
  });

  render(<RouterProvider router={router} />);
  return router;
}

describe("Landing page workspaces", () => {
  it("routes each stakeholder CTA to its workspace", async () => {
    const router = renderWorkspacePicker();

    expect(
      await screen.findByRole("heading", { name: "One campus. Three connected spaces." }),
    ).toBeInTheDocument();

    const destinations = [
      ["Enter Student Space", "/student/dashboard", "Student workspace destination"],
      ["Enter Alumni Space", "/alumni/dashboard", "Alumni workspace destination"],
      ["Enter TPC Workspace", "/tpc/dashboard", "TPC workspace destination"],
    ] as const;

    for (const [label, pathname, heading] of destinations) {
      fireEvent.click(screen.getByRole("link", { name: label }));
      expect(await screen.findByRole("heading", { name: heading })).toBeInTheDocument();
      expect(router.state.location.pathname).toBe(pathname);
      await router.navigate({ to: "/" });
      await screen.findByRole("heading", { name: "One campus. Three connected spaces." });
    }
  });

  it("covers the seven placement and career-development capabilities", () => {
    render(<FeatureShowcase />);

    [
      "Placement opportunities",
      "Application tracking",
      "Smart alerts",
      "Interview experiences",
      "Alumni mentorship",
      "Peer learning",
      "Placement administration",
    ].forEach((title) => expect(screen.getByRole("heading", { name: title })).toBeInTheDocument());
  });
});
