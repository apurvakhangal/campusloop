import { createFileRoute } from "@tanstack/react-router";

import { StudentOpportunityDetailPage } from "@/components/student/student-opportunities-pages";

export const Route = createFileRoute("/student/opportunities/$opportunityId")({
  head: () => ({ meta: [{ title: "Placement drive details · CampusLoop" }] }),
  component: OpportunityDetailRoute,
});

function OpportunityDetailRoute() {
  const { opportunityId } = Route.useParams();
  return <StudentOpportunityDetailPage opportunityId={opportunityId} />;
}
