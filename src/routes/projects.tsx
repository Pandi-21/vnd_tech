import { createFileRoute } from "@tanstack/react-router";
import { buildPageHead } from "@/lib/seo";
import { CtaBand, PageHeader, ProjectsGrid } from "@/components/site/sections";

export const Route = createFileRoute("/projects")({
  head: () =>
    buildPageHead({
      title: "Our Work — VND Tech | Selected Case Studies & Projects",
      description:
        "Selected digital products and platforms engineered by VND Tech across web, mobile, AI, and social impact.",
      path: "/projects",
      ogTitle: "Our Work — VND Tech",
      ogDescription: "Ideas into impact: selected VND Tech projects.",
      breadcrumbName: "Projects",
    }),
  component: () => (
    <>
      <PageHeader eyebrow="Selected Work" title={"RECENT\nPROJECTS."} sub="Real platforms and digital products we have designed, built, and shipped with our partners." />
      <ProjectsGrid />
      <CtaBand />
    </>
  ),
});
