import { createFileRoute } from "@tanstack/react-router";

import { StudentNotificationsPage } from "@/components/student/student-journey-pages";

export const Route = createFileRoute("/student/notifications")({
  head: () => ({ meta: [{ title: "Notifications · CampusLoop" }] }),
  component: StudentNotificationsPage,
});
