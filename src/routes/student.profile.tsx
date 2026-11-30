import { createFileRoute } from "@tanstack/react-router";

import { StudentProfilePage } from "@/components/student/student-profile-page";

export const Route = createFileRoute("/student/profile")({
  head: () => ({ meta: [{ title: "Student profile · CampusLoop" }] }),
  component: StudentProfilePage,
});
