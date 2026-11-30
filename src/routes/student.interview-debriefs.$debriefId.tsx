import { createFileRoute } from "@tanstack/react-router";

import { StudentInterviewDebriefDetailPage } from "@/components/student/student-interview-pages";

export const Route = createFileRoute("/student/interview-debriefs/$debriefId")({
  head: () => ({ meta: [{ title: "Interview debrief · CampusLoop" }] }),
  component: InterviewDebriefRoute,
});

function InterviewDebriefRoute() {
  const { debriefId } = Route.useParams();
  return <StudentInterviewDebriefDetailPage debriefId={debriefId} />;
}
