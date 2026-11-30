import { createFileRoute } from "@tanstack/react-router";

import { StudentMockInterviewBookingPage } from "@/components/student/student-mentorship-pages";

export const Route = createFileRoute("/student/mentorship/book/$mentorId")({
  head: () => ({ meta: [{ title: "Book a mock interview · CampusLoop" }] }),
  component: MockInterviewBookingRoute,
});

function MockInterviewBookingRoute() {
  const { mentorId } = Route.useParams();
  return <StudentMockInterviewBookingPage mentorId={mentorId} />;
}
