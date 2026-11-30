import { createFileRoute } from "@tanstack/react-router";

import { StudentMentorshipPage } from "@/components/student/student-mentorship-pages";

export const Route = createFileRoute("/student/mentorship")({
  head: () => ({ meta: [{ title: "Alumni mentorship · CampusLoop" }] }),
  component: StudentMentorshipPage,
});
