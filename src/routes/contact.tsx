import { createFileRoute } from "@tanstack/react-router";
import { ContactForm, PageHeader } from "@/components/site/sections";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — VND Tech" },
      { name: "description", content: "Start your project with VND Tech. Tell us about your idea and we'll respond within 24 hours." },
      { property: "og:title", content: "Contact — VND Tech" },
      { property: "og:description", content: "Let's build something extraordinary." },
    ],
  }),
  component: () => (
    <>
      <PageHeader eyebrow="Contact" title={"LET'S BUILD\nSOMETHING EXTRAORDINARY."} sub="Share a few details and our team will get back to you within one business day." />
      <ContactForm />
    </>
  ),
});
