import { createFileRoute } from "@tanstack/react-router";
import { CtaBand, PageHeader, Process, ServicesGrid } from "@/components/site/sections";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — VND Tech" },
      { name: "description", content: "Websites, web apps, mobile apps, UI/UX, custom software, AI & automation and tech consulting." },
      { property: "og:title", content: "Services — VND Tech" },
      { property: "og:description", content: "End-to-end digital services engineered for impact." },
    ],
  }),
  component: () => (
    <>
      <PageHeader eyebrow="Services" title={"WHAT WE\nENGINEER."} sub="Eight disciplines, one team. From first sketch to global scale, we cover the full product lifecycle." />
      <ServicesGrid />
      <Process />
      <CtaBand />
    </>
  ),
});
