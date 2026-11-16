import { createFileRoute } from "@tanstack/react-router";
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
  head: () => ({
    meta: [
      { title: "VND Tech — We Build What's Next" },
      { name: "description", content: "VND Tech crafts premium websites, apps, AI and custom software for ambitious brands." },
      { property: "og:title", content: "VND Tech — We Build What's Next" },
      { property: "og:description", content: "Premium digital engineering: web, mobile, AI and custom software." },
    ],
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
