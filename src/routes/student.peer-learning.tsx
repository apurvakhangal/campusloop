import { createFileRoute } from "@tanstack/react-router";

import { StudentPeerLearningPage } from "@/components/student/student-community-pages";

export const Route = createFileRoute("/student/peer-learning")({
  head: () => ({ meta: [{ title: "Peer learning · CampusLoop" }] }),
  component: StudentPeerLearningPage,
});
