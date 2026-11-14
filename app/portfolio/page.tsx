import type { Metadata } from "next";
import { ButtonLink, CallToAction } from "@/components/Chrome";
import PageHead from "@/components/PageHead";
import PortfolioGrid from "@/components/PortfolioGrid";
import { projects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Portfolio",
  description: "Selected projects by Zorka Systems.",
};

export default function PortfolioPage() {
  return (
    <>
      <PageHead
        title="Portfolio"
        ghost="Work"
        lede="A selection of projects. Open one to read what the problem was, what we built and how it looks."
      >
        <ButtonLink href="/services">What we build</ButtonLink>
      </PageHead>

      <section className="section" style={{ paddingTop: 0 }}>
        <PortfolioGrid projects={projects} />
      </section>

      <CallToAction title="Your project could be next" />
    </>
  );
}
