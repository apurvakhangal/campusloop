import { createFileRoute } from "@tanstack/react-router";

import { StudentLoginPage } from "@/components/auth/login-page";

export const Route = createFileRoute("/login")({
  head: () => ({ meta: [{ title: "Log in to CampusLoop" }] }),
  component: StudentLoginPage,
});
