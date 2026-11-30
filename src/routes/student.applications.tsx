import { createFileRoute } from "@tanstack/react-router";

import { StudentApplicationsPage } from "@/components/student/student-journey-pages";

export const Route = createFileRoute("/student/applications")({
  head: () => ({ meta: [{ title: "My applications · CampusLoop" }] }),
  component: StudentApplicationsPage,
});
