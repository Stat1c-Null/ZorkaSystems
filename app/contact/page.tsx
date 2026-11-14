import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { ButtonLink } from "@/components/Chrome";
import ContactForm from "@/components/ContactForm";
import PageHead from "@/components/PageHead";
import Reveal from "@/components/Reveal";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Tell Zorka Systems about your project.",
};

export default function ContactPage() {
  return (
    <>
      <PageHead
        title="Contact"
        ghost="Signal"
        lede="Tell us what you want to build. A few sentences is enough to start."
      >
        <ButtonLink href="/portfolio">See our work</ButtonLink>
      </PageHead>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="contact">
          <Reveal>
            <ContactForm />
          </Reveal>
          <Reveal delay={0.1}>
            <div className="sidecard panel">
              <span className="tag">Open for new projects</span>
              <div className="signal" aria-hidden="true">
                {Array.from({ length: 16 }, (_, i) => (
                  <i key={i} style={{ "--i": i } as CSSProperties} />
                ))}
              </div>
              <h2 className="h3">Prefer email?</h2>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </div>
            <div className="sidecard panel">
              <h2 className="h3">What happens next</h2>
              <ol className="checks">
                <li>We read your message and reply with questions.</li>
                <li>A short call to agree on scope.</li>
                <li>You receive a written plan and estimate.</li>
              </ol>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
