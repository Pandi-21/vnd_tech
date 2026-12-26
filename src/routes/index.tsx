import { createFileRoute } from "@tanstack/react-router";
import { buildPageHead, getFaqSchema } from "@/lib/seo";
import {
  AboutSection,
  CtaBand,
  FaqSection,
  Hero,
  Marquee,
  Process,
  ProjectsShowcase,
  ServicesGrid,
  Stats,
  TechStackTicker,
  Testimonials,
  WhyUs,
} from "@/components/site/sections";

export const Route = createFileRoute("/")({
  head: () =>
    buildPageHead({
      title: "VND Tech — Web, Mobile & Software Engineering Studio",
      description:
        "VND Tech builds fast, reliable websites, web & mobile applications, and custom software from Tamil Nadu, India.",
      path: "/",
      ogTitle: "VND Tech — Digital Engineering Studio",
      ogDescription:
        "Websites, web & mobile applications, custom software, and workflow automation built by senior engineers.",
      extraSchemas: [getFaqSchema()],
    }),
  component: Index,
});

function Index() {
  return (
    <>
      <Hero />
      <TechStackTicker />
      <AboutSection />
      <Stats />
      <ServicesGrid limit={4} />
      <ProjectsShowcase />
      <WhyUs />
      <Process />
      <Testimonials />
      <FaqSection />
      <CtaBand />
    </>
  );
}
