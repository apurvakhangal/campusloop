import { createFileRoute } from "@tanstack/react-router";

import { StudentOnboardingPage } from "@/components/auth/student-onboarding-page";

export const Route = createFileRoute("/onboarding")({
  head: () => ({
    meta: [
      { title: "Complete your CampusLoop student profile" },
      {
        name: "description",
        content: "Set up your academic details, career interests, and placement preferences.",
      },
    ],
  }),
  component: StudentOnboardingPage,
});
