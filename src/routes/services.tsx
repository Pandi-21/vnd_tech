import { createFileRoute } from "@tanstack/react-router";
import { buildPageHead } from "@/lib/seo";
import { CtaBand, PageHeader, Process, ServicesGrid } from "@/components/site/sections";

export const Route = createFileRoute("/services")({
  head: () =>
    buildPageHead({
      title: "Services — VND Tech | Web, Mobile, AI & Custom Software",
      description:
        "Websites, web applications, mobile apps, UI/UX design, custom software, AI & automation, and tech consulting engineered for scale.",
      path: "/services",
      ogTitle: "Services — VND Tech",
      ogDescription: "End-to-end digital services engineered for impact.",
      breadcrumbName: "Services",
    }),
  component: () => (
    <>
      <PageHeader eyebrow="Services" title={"WHAT WE\nBUILD."} sub="Eight core capabilities under one roof—from product design and web platforms to mobile apps and automation." />
      <ServicesGrid />
      <Process />
      <CtaBand />
    </>
  ),
});
