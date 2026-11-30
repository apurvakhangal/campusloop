import { createFileRoute } from "@tanstack/react-router";

import { StudentResourcesPage } from "@/components/student/student-community-pages";

export const Route = createFileRoute("/student/resources")({
  head: () => ({ meta: [{ title: "Preparation resources · CampusLoop" }] }),
  component: StudentResourcesPage,
});
