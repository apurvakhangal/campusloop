import { createFileRoute } from "@tanstack/react-router";

import { AlumniWorkspaceSectionPage } from "@/components/alumni/alumni-section-page";

export const Route = createFileRoute("/alumni/$section")({
  head: () => ({ meta: [{ title: "Alumni workspace · CampusLoop" }] }),
  component: AlumniSectionRoute,
});

function AlumniSectionRoute() {
  const { section } = Route.useParams();
  return <AlumniWorkspaceSectionPage section={section} />;
}
