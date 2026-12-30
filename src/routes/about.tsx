import { createFileRoute } from "@tanstack/react-router";
import { buildPageHead } from "@/lib/seo";
import {
  AboutHero,
  AboutServicesCatalog,
  AboutProductsShowcase,
  AboutVentures,
  VisionMissionSection,
  StudioLocation,
} from "@/components/site/AboutSections";
import { Stats, CtaBand } from "@/components/site/sections";

export const Route = createFileRoute("/about")({
  head: () =>
    buildPageHead({
      title: "About — VND Tech | A Venture of VND Media Group",
      description:
        "VND Tech is an initiative of VND Media Group, delivering digital marketing, websites, custom software, AI automation, and scalable digital products.",
      path: "/about",
      ogTitle: "About — VND Tech",
      ogDescription: "Empowering Businesses Through Media, Technology & Digital Innovation.",
      breadcrumbName: "About",
    }),
  component: () => (
    <>
      <AboutHero />
      <AboutServicesCatalog />
      <AboutProductsShowcase />
      <AboutVentures />
      <VisionMissionSection />
      <Stats />
      <StudioLocation />
      <CtaBand />
    </>
  ),
});
