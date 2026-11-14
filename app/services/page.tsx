import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { ButtonLink, CallToAction } from "@/components/Chrome";
import PageHead from "@/components/PageHead";
import Reveal from "@/components/Reveal";
import ServiceGlyph from "@/components/ServiceGlyph";
import { process, services } from "@/lib/services";

export const metadata: Metadata = {
  title: "Services",
  description: "Websites, web applications, mobile apps and bots, built by one team.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHead
        title="Services"
        ghost="Build"
        lede="Websites, web applications, mobile apps and bots. Pick one, or combine them into a single product with one team behind it."
      >
        <ButtonLink href="/contact" solid>
          Start a project
        </ButtonLink>
        <ButtonLink href="/portfolio">See our work</ButtonLink>
      </PageHead>

      <section className="section">
        {services.map((service) => (
          <Reveal key={service.id}>
            <article id={service.id} className="service panel">
              <div className="service__lead">
                <ServiceGlyph id={service.id} />
                <h2 className="service__title">{service.title}</h2>
                <p className="lede">{service.pitch}</p>
              </div>
              <div className="service__detail">
                <div>
                  <h3 className="tag">What you get</h3>
                  <ul className="checks" style={{ marginTop: 14 }}>
                    {service.deliverables.map((item, i) => (
                      <li key={item} style={{ "--i": i } as CSSProperties}>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="tag">Built with</h3>
                  <ul className="stack" style={{ marginTop: 14 }}>
                    {service.stack.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <ButtonLink href="/contact">Ask about {service.title.toLowerCase()}</ButtonLink>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </section>

      <div className="rule" aria-hidden="true" />

      <section className="section">
        <Reveal className="section__head">
          <h2 className="h2">The same four stages on every project</h2>
          <p className="lede">Whatever we build, it moves through these in order.</p>
        </Reveal>
        <Reveal>
          <ol className="steps">
            {process.map((step, i) => (
              <li key={step.title} className="step" style={{ "--i": i } as CSSProperties}>
                <span className="step__n" aria-hidden="true" />
                <h3 className="h3">{step.title}</h3>
                <p className="muted">{step.body}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </section>

      <CallToAction title="Not sure which one you need?" />
    </>
  );
}
