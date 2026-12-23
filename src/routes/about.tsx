import { createFileRoute } from "@tanstack/react-router";
import { buildPageHead } from "@/lib/seo";
import {
  AboutHero,
  StoryTimeline,
  CoreValues,
  TechStackMatrix,
  StudioLocation,
} from "@/components/site/AboutSections";
import { Stats, CtaBand } from "@/components/site/sections";

export const Route = createFileRoute("/about")({
  head: () =>
    buildPageHead({
      title: "About — VND Tech | Digital Engineering Studio",
      description:
        "The story, principles, tech stack, and engineering team behind VND Tech. High-performance digital engineering studio in Tamil Nadu, India.",
      path: "/about",
      ogTitle: "About — VND Tech",
      ogDescription: "Beyond code. We shape what's next.",
      breadcrumbName: "About",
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
