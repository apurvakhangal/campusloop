import { createFileRoute } from "@tanstack/react-router";

import { StudentInterviewDebriefsPage } from "@/components/student/student-interview-pages";

export const Route = createFileRoute("/student/interview-debriefs")({
  head: () => ({ meta: [{ title: "Interview debriefs · CampusLoop" }] }),
  component: StudentInterviewDebriefsPage,
});
