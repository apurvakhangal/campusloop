import { createFileRoute } from "@tanstack/react-router";

import { StudentDashboardPage } from "@/components/student/student-dashboard-page";

export const Route = createFileRoute("/student/dashboard")({
  head: () => ({ meta: [{ title: "Student dashboard · CampusLoop" }] }),
  component: StudentDashboardPage,
});
