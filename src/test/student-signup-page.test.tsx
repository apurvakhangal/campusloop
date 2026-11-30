import {
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
  Outlet,
  RouterProvider,
} from "@tanstack/react-router";
import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";

import { ForgotPasswordPage } from "@/components/auth/forgot-password-page";
import { StudentLoginPage } from "@/components/auth/login-page";
import { StudentOnboardingPage } from "@/components/auth/student-onboarding-page";
import { StudentSignupPage } from "@/components/auth/student-signup-page";
import { createStudentOnboardingDraft, saveStudentOnboardingDraft } from "@/lib/student-onboarding";

function renderApp(path: string) {
  const rootRoute = createRootRoute({ component: Outlet });
  const homeRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/",
    component: () => null,
  });
  const signupRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/signup",
    component: StudentSignupPage,
  });
  const onboardingRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/onboarding",
    component: StudentOnboardingPage,
  });
  const loginRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/login",
    component: StudentLoginPage,
  });
  const forgotRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/forgot-password",
    component: ForgotPasswordPage,
  });
  const studentDashboardRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/student/dashboard",
    component: () => <h1>Student dashboard preview</h1>,
  });
  const router = createRouter({
    routeTree: rootRoute.addChildren([
      homeRoute,
      signupRoute,
      onboardingRoute,
      loginRoute,
      forgotRoute,
      studentDashboardRoute,
    ]),
    history: createMemoryHistory({ initialEntries: [path] }),
  });

  return render(<RouterProvider router={router} />);
}

beforeEach(() => {
  window.sessionStorage.clear();
});

describe("Student sign-up and onboarding flow", () => {
  it("requires a campus email and student confirmation", async () => {
    renderApp("/signup");

    fireEvent.change(await screen.findByLabelText("Full name"), {
      target: { value: "Asha Sharma" },
    });
    fireEvent.change(screen.getByLabelText("College email (.edu / .ac.in)"), {
      target: { value: "asha@example.com" },
    });
    fireEvent.change(screen.getByLabelText("Password"), {
      target: { value: "CampusLoop123" },
    });
    fireEvent.change(screen.getByLabelText("Confirm password"), {
      target: { value: "CampusLoop123" },
    });
    fireEvent.submit(screen.getByRole("form", { name: "Student account sign-up form" }));

    expect(
      screen.getByText("Use an official university email ending in .edu or .ac.in."),
    ).toBeInTheDocument();
    expect(screen.getByText("Confirm that you are a student to continue.")).toBeInTheDocument();
    expect(screen.queryByRole("status")).not.toBeInTheDocument();
  });

  it("reports a missing target package tier beside that preference", async () => {
    const draft = createStudentOnboardingDraft("Asha Sharma", "asha@college.ac.in");
    saveStudentOnboardingDraft({
      ...draft,
      careerTracks: ["Software Development"],
      step: 2,
    });
    renderApp("/onboarding");

    await screen.findByRole("heading", { name: "Placement & role tracks" });
    fireEvent.click(screen.getByRole("button", { name: /Continue to Skills & Preferences/ }));

    const targetTierGroup = screen.getByRole("group", { name: "Primary target package tier" });
    expect(within(targetTierGroup).getByRole("alert")).toHaveTextContent(
      "Choose a target package tier.",
    );
    expect(screen.queryByText("Choose at least one career track.")).not.toBeInTheDocument();
  });

  it("keeps the missing career-track validation beside the track choices", async () => {
    const draft = createStudentOnboardingDraft("Asha Sharma", "asha@college.ac.in");
    saveStudentOnboardingDraft({
      ...draft,
      targetTier: "Target tier · 18–30 LPA",
      step: 2,
    });
    renderApp("/onboarding");

    await screen.findByRole("heading", { name: "Placement & role tracks" });
    fireEvent.click(screen.getByRole("button", { name: /Continue to Skills & Preferences/ }));

    expect(await screen.findByRole("alert")).toHaveTextContent("Choose at least one career track.");
    expect(screen.queryByText("Choose a target package tier.")).not.toBeInTheDocument();
  });

  it("starts onboarding after valid sign-up without storing credentials", async () => {
    renderApp("/signup");

    fireEvent.change(await screen.findByLabelText("Full name"), {
      target: { value: "Asha Sharma" },
    });
    fireEvent.change(screen.getByLabelText("College email (.edu / .ac.in)"), {
      target: { value: "asha@college.ac.in" },
    });
    fireEvent.change(screen.getByLabelText("Password"), {
      target: { value: "CampusLoop123" },
    });
    fireEvent.change(screen.getByLabelText("Confirm password"), {
      target: { value: "CampusLoop123" },
    });
    fireEvent.click(
      screen.getByLabelText("I confirm that I’m a student and want to continue to profile setup."),
    );
    fireEvent.submit(screen.getByRole("form", { name: "Student account sign-up form" }));

    expect(
      await screen.findByRole("heading", { name: "Academic credentials" }),
    ).toBeInTheDocument();
    const savedDraft = JSON.parse(
      window.sessionStorage.getItem("campusloop.student-onboarding.demo") ?? "{}",
    ) as Record<string, unknown>;
    expect(savedDraft).toMatchObject({ fullName: "Asha Sharma", email: "asha@college.ac.in" });
    expect(savedDraft).not.toHaveProperty("password");
    expect(savedDraft).not.toHaveProperty("confirmPassword");
  });

  it("clears a password mismatch when the password is changed to match", async () => {
    renderApp("/signup");

    fireEvent.change(await screen.findByLabelText("Password"), {
      target: { value: "CampusLoop123" },
    });
    fireEvent.change(screen.getByLabelText("Confirm password"), {
      target: { value: "Different123" },
    });
    fireEvent.submit(screen.getByRole("form", { name: "Student account sign-up form" }));

    expect(screen.getByText("Passwords do not match.")).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText("Password"), {
      target: { value: "Different123" },
    });

    expect(screen.queryByText("Passwords do not match.")).not.toBeInTheDocument();
  });

  it("completes the four onboarding steps and presents the honest demo result", async () => {
    renderApp("/signup");

    fireEvent.change(await screen.findByLabelText("Full name"), {
      target: { value: "Asha Sharma" },
    });
    fireEvent.change(screen.getByLabelText("College email (.edu / .ac.in)"), {
      target: { value: "asha@college.ac.in" },
    });
    fireEvent.change(screen.getByLabelText("Password"), {
      target: { value: "CampusLoop123" },
    });
    fireEvent.change(screen.getByLabelText("Confirm password"), {
      target: { value: "CampusLoop123" },
    });
    fireEvent.click(
      screen.getByLabelText("I confirm that I’m a student and want to continue to profile setup."),
    );
    fireEvent.submit(screen.getByRole("form", { name: "Student account sign-up form" }));

    await screen.findByRole("heading", { name: "Academic credentials" });
    fireEvent.change(screen.getByLabelText("College or university name"), {
      target: { value: "Example University" },
    });
    fireEvent.change(screen.getByLabelText("Degree programme"), {
      target: { value: "Bachelor of Technology (B.Tech)" },
    });
    fireEvent.change(screen.getByLabelText("Department / branch"), {
      target: { value: "Computer Science" },
    });
    fireEvent.change(screen.getByLabelText("Expected graduation year"), {
      target: { value: "2027" },
    });
    fireEvent.change(screen.getByLabelText("Current cumulative GPA"), {
      target: { value: "8.4" },
    });
    fireEvent.click(screen.getByRole("button", { name: /Continue to Career Interests/ }));

    fireEvent.click(screen.getByRole("button", { name: /Software Development/ }));
    fireEvent.click(screen.getByRole("button", { name: "Target tier · 18–30 LPA" }));
    fireEvent.click(screen.getByRole("button", { name: /Continue to Skills & Preferences/ }));

    fireEvent.click(screen.getByRole("button", { name: /Data Structures & Algorithms/ }));
    fireEvent.click(screen.getByRole("button", { name: /Hybrid arrangement/ }));
    fireEvent.click(screen.getByRole("button", { name: /Continue to Profile Review/ }));

    expect(await screen.findByRole("heading", { name: "Profile summary" })).toBeInTheDocument();
    expect(screen.getByText("Example University")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Finish setup preview" }));

    expect(
      await screen.findByRole("heading", { name: "You’re officially in the loop." }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Account creation and institutional verification are not connected yet/),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Open student dashboard/ })).toHaveAttribute(
      "href",
      "/student/dashboard",
    );
    await waitFor(() => {
      const savedDraft = JSON.parse(
        window.sessionStorage.getItem("campusloop.student-onboarding.demo") ?? "{}",
      ) as Record<string, unknown>;
      expect(savedDraft["step"]).toBe(5);
    });
  });

  it("opens the dashboard preview without storing credentials or implying authentication", async () => {
    renderApp("/login");

    fireEvent.change(await screen.findByLabelText("College email"), {
      target: { value: "asha@college.ac.in" },
    });
    fireEvent.change(screen.getByLabelText("Campus password"), {
      target: { value: "CampusLoop123" },
    });
    fireEvent.submit(screen.getByRole("form", { name: "Student login form" }));

    expect(
      await screen.findByRole("heading", { name: "Student dashboard preview" }),
    ).toBeInTheDocument();
    expect(window.sessionStorage.getItem("campusloop.student-onboarding.demo")).toBeNull();
  });

  it("does not imply that a password reset email was sent", async () => {
    renderApp("/forgot-password");

    fireEvent.change(await screen.findByLabelText("College email"), {
      target: { value: "asha@college.ac.in" },
    });
    fireEvent.submit(screen.getByRole("form", { name: "Password reset form" }));

    expect(await screen.findByRole("status")).toHaveTextContent(
      "Password reset is not connected yet. No reset email has been sent",
    );
  });
});
