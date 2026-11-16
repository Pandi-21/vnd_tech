import { createFileRoute } from "@tanstack/react-router";
import {
  AboutHero,
  StoryTimeline,
  CoreValues,
  TechStackMatrix,
  StudioLocation,
} from "@/components/site/AboutSections";
import { Stats, CtaBand } from "@/components/site/sections";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — VND Tech | Digital Engineering Studio" },
      {
        name: "description",
        content:
          "The story, principles, tech stack, and engineering team behind VND Tech. High-performance digital engineering studio.",
      },
      { property: "og:title", content: "About — VND Tech" },
      { property: "og:description", content: "Beyond code. We shape what's next." },
    ],
  }),
  component: () => (
    <>
      <AboutHero />
      <StoryTimeline />
      <CoreValues />
      <TechStackMatrix />
      <Stats />
      <StudioLocation />
      <CtaBand />
    </>
  ),
});
