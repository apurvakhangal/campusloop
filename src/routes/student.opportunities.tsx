import { createFileRoute } from "@tanstack/react-router";

import { StudentOpportunitiesPage } from "@/components/student/student-opportunities-pages";

export const Route = createFileRoute("/student/opportunities")({
  head: () => ({ meta: [{ title: "Placement drives · CampusLoop" }] }),
  component: StudentOpportunitiesPage,
});
