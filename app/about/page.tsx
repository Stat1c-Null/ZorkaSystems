import type { Metadata } from "next";
import { ButtonLink, CallToAction } from "@/components/Chrome";
import PageHead from "@/components/PageHead";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "About",
  description: "Who Zorka Systems is and how the agency works.",
};

// Draft copy: replace with the agency's real story and principles.
const PRINCIPLES = [
  {
    title: "Working software early",
    body: "You see a running version in the first weeks, not a slide deck. Decisions get made on the real thing.",
  },
  {
    title: "One team, start to finish",
    body: "The people who scope the project are the people who design, build and launch it.",
  },
  {
    title: "Plain language",
    body: "Estimates, updates and trade-offs are explained without jargon, so you can make the call.",
  },
  {
    title: "Built to be handed over",
    body: "Clean code, documentation and full access. The product is yours, with or without us.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHead
        title="About"
        ghost="Zorka"
        lede="Zorka Systems is a software engineering agency. We take products from an idea to something people use every day."
      >
        <ButtonLink href="/services">What we build</ButtonLink>
        <ButtonLink href="/contact" solid>
          Talk to us
        </ButtonLink>
      </PageHead>

      <section className="section">
        <div className="duo">
          <Reveal className="duo__text">
            <h2 className="h2">Named after a star</h2>
            <p className="lede">
              Zorka means star. For centuries a star was how you found your way: a fixed point to
              steer by when the map ran out.
            </p>
            <p className="muted" style={{ maxWidth: "56ch" }}>
              That is the job we take on. Most projects start with a goal and a lot of unknowns. We
              turn the goal into a plan, the plan into working software, and keep the direction
              steady while the details change.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <svg className="orbit" viewBox="0 0 400 400" fill="none" stroke="currentColor" aria-hidden="true">
              <g>
                <circle cx="200" cy="200" r="180" strokeOpacity="0.35" strokeDasharray="2 10" />
                <rect x="376" y="196" width="8" height="8" fill="#ffa63d" stroke="none" />
              </g>
              <g>
                <circle cx="200" cy="200" r="128" strokeOpacity="0.5" />
                <circle cx="72" cy="200" r="6" fill="currentColor" stroke="none" />
              </g>
              <g>
                <circle cx="200" cy="200" r="76" strokeOpacity="0.6" strokeDasharray="14 8" />
                <circle cx="200" cy="124" r="4" fill="#ffa63d" stroke="none" />
              </g>
              <path
                className="orbit__star"
                fill="currentColor"
                stroke="none"
                d="M200 150l12 38 38 12-38 12-12 38-12-38-38-12 38-12z"
              />
            </svg>
          </Reveal>
        </div>
      </section>

      <div className="rule" aria-hidden="true" />

      <section className="section">
        <Reveal className="section__head">
          <h2 className="h2">What we hold ourselves to</h2>
          <p className="lede">Four habits that shape every project we take on.</p>
        </Reveal>
        <div className="principles">
          {PRINCIPLES.map((principle, i) => (
            <Reveal key={principle.title} delay={(i % 2) * 0.1}>
              <article className="principle panel">
                <h3 className="h3">{principle.title}</h3>
                <p className="muted">{principle.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <CallToAction title="Let's build something" />
    </>
  );
}
