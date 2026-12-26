import { createFileRoute } from "@tanstack/react-router";
import { buildPageHead } from "@/lib/seo";
import { ContactForm, PageHeader } from "@/components/site/sections";

export const Route = createFileRoute("/contact")({
  head: () =>
    buildPageHead({
      title: "Contact — VND Tech | Start Your Project",
      description:
        "Start your project with VND Tech. Share your requirements and our senior engineering team will respond within 24 hours.",
      path: "/contact",
      ogTitle: "Contact — VND Tech",
      ogDescription: "Let's build something extraordinary.",
      breadcrumbName: "Contact",
    }),
  component: () => (
    <>
      <PageHeader eyebrow="Contact" title={"START A\nCONVERSATION."} sub="Tell us what you are building and our engineering team will reply within one business day." />
      <ContactForm />
    </>
  ),
});
