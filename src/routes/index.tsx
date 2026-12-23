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
      title: "VND Tech — We Build What's Next | Digital Engineering Studio",
      description:
        "VND Tech crafts high-performance websites, web & mobile apps, AI automation, and custom software for ambitious brands worldwide.",
      path: "/",
      ogTitle: "VND Tech — We Build What's Next",
      ogDescription:
        "Premium digital engineering: websites, web & mobile apps, AI automation, and custom software.",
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
