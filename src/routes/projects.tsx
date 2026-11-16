import { createFileRoute } from "@tanstack/react-router";
import { CtaBand, PageHeader, ProjectsGrid } from "@/components/site/sections";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Our Work — VND Tech" },
      { name: "description", content: "Selected projects by VND Tech across fintech, mobile, AI and brand experiences." },
      { property: "og:title", content: "Our Work — VND Tech" },
      { property: "og:description", content: "Ideas into impact: selected VND Tech projects." },
    ],
  }),
  component: () => (
    <>
      <PageHeader eyebrow="Our Work" title={"IDEAS INTO\nIMPACT."} sub="A selection of products we've designed and engineered with partners around the world." />
      <ProjectsGrid />
      <CtaBand />
    </>
  ),
});
