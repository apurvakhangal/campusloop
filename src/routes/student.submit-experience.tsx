import { createFileRoute } from "@tanstack/react-router";

import { StudentSubmitExperiencePage } from "@/components/student/student-interview-pages";

export const Route = createFileRoute("/student/submit-experience")({
  head: () => ({ meta: [{ title: "Share an interview experience · CampusLoop" }] }),
  component: StudentSubmitExperiencePage,
});
