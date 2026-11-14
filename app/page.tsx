import Link from "next/link";
import type { CSSProperties } from "react";
import { ButtonLink, CallToAction } from "@/components/Chrome";
import Reveal from "@/components/Reveal";
import Scramble from "@/components/Scramble";
import ServiceGlyph from "@/components/ServiceGlyph";
import StarCore from "@/components/StarCore";
import Terminal from "@/components/Terminal";
import WorkCard from "@/components/WorkCard";
import { projects } from "@/lib/projects";
import { process, services } from "@/lib/services";

const TICKER = [
  "Websites",
  "Web applications",
  "Mobile apps",
  "Bots",
  "Automation",
  "API integrations",
  "Interface design",
  "Launch and support",
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero__floor" aria-hidden="true" />
        <div className="hero__core">
          <StarCore />
        </div>

        <div className="hero__inner">
          <h1 className="hero__title">
            <span className="glitch" data-text="Zorka">
              <Scramble text="Zorka" />
            </span>
            <span className="outline glitch" data-text="Systems">
              Systems
            </span>
          </h1>
          <div className="hero__meta">
            <p className="lede">
              A software engineering agency. We design, build and launch websites, applications,
              mobile apps and bots.
            </p>
            <div className="btn-row">
              <ButtonLink href="/contact" solid>
                Start a project
              </ButtonLink>
              <ButtonLink href="/portfolio">See our work</ButtonLink>
            </div>
          </div>
        </div>

        <div className="ticker" aria-hidden="true">
          <div className="ticker__track">
            {[...TICKER, ...TICKER, ...TICKER, ...TICKER].map((item, i) => (
              <span key={i} className="ticker__item">
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <Reveal className="section__head">
          <h2 className="h2">Four things we build, start to finish</h2>
          <p className="lede">
            One team covers design, code and launch, so nothing gets lost between a studio, a
            contractor and a hosting company.
          </p>
        </Reveal>
        <div className="modules">
          {services.map((service, i) => (
            <Reveal key={service.id} delay={i * 0.08}>
              <Link
                href={`/services#${service.id}`}
                className="module panel"
                style={{ "--trace-delay": `${-i * 1.7}s` } as CSSProperties}
              >
                <ServiceGlyph id={service.id} />
                <h3 className="h3">{service.title}</h3>
                <p className="muted">{service.short}</p>
                <span className="module__go">
                  What you get
                  <span className="btn__chev" aria-hidden="true" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <div className="rule" aria-hidden="true" />

      <section className="section">
        <Reveal className="section__head">
          <h2 className="h2">Recent work</h2>
          <div className="duo__text">
            <p className="lede">Open a project to read how it was built and see it in detail.</p>
            <ButtonLink href="/portfolio">Browse the portfolio</ButtonLink>
          </div>
        </Reveal>
        <div className="work-grid">
          {projects.slice(0, 2).map((project, i) => (
            <Reveal key={project.slug} delay={i * 0.1}>
              <WorkCard project={project} index={i} />
            </Reveal>
          ))}
        </div>
      </section>

      <div className="rule" aria-hidden="true" />

      <section className="section">
        <Reveal className="section__head">
          <h2 className="h2">How a project runs</h2>
          <p className="lede">
            Four stages, each ending with something you can see and sign off before the next begins.
          </p>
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

      <div className="rule" aria-hidden="true" />

      <section className="section">
        <div className="duo">
          <Reveal>
            <Terminal />
          </Reveal>
          <Reveal className="duo__text" delay={0.1}>
            <h2 className="h2">Engineers you can talk to</h2>
            <p className="lede">
              You work directly with the people writing the code. No account managers relaying
              messages, no surprises on the invoice.
            </p>
            <ButtonLink href="/about">About the agency</ButtonLink>
          </Reveal>
        </div>
      </section>

      <CallToAction />
    </>
  );
}
