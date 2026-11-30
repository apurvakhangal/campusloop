import { createFileRoute } from "@tanstack/react-router";

import { StudentSignupPage } from "@/components/auth/student-signup-page";

export const Route = createFileRoute("/signup")({
  head: () => ({
    meta: [
      { title: "Create your CampusLoop account" },
      {
        name: "description",
        content: "Join your campus community and get ready for your placement journey.",
      },
    ],
  }),
  component: StudentSignupPage,
});
