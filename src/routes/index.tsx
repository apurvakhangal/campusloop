import { createFileRoute } from "@tanstack/react-router";

import { LandingPage } from "@/components/marketing/landing-page";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "CampusLoop — Your placement journey, all in one place" },
      {
        name: "description",
        content:
          "CampusLoop connects students, alumni and placement teams with opportunities, mentorship, interview preparation and campus hiring updates.",
      },
      { property: "og:title", content: "CampusLoop — Your placement journey, all in one place" },
      {
        property: "og:description",
        content:
          "Discover opportunities, prepare together and move forward with your campus community.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LandingPage,
});
