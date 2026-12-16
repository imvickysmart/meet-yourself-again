import { createFileRoute } from "@tanstack/react-router";
import { ReadingExperience } from "../components/reading-experience";

export const Route = createFileRoute("/reading")({
  head: () => ({
    meta: [
      { title: "Your reflection — Self." },
      {
        name: "description",
        content:
          "Explore eight illustrative chapters, respond to what resonates, and create a feedback-based reflection. Birth details stay on your device.",
      },
      { property: "og:title", content: "Your reflection — Self." },
      {
        property: "og:description",
        content: "An interactive, illustrative exploration. A mirror, not a prediction.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ReadingExperience,
});
