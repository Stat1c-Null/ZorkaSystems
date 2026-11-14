import Link from "next/link";
import type { ReactNode } from "react";
import { nav, site } from "@/lib/site";
import Reveal from "./Reveal";

/** Button-styled link used for navigation between pages. */
export function ButtonLink({
  href,
  children,
  solid = false,
  back = false,
}: {
  href: string;
  children: ReactNode;
  solid?: boolean;
  back?: boolean;
}) {
  return (
    <Link href={href} className={`btn${solid ? " btn--solid" : ""}${back ? " btn--back" : ""}`}>
      {children}
      <span className="btn__chev" aria-hidden="true" />
    </Link>
  );
}

/** Closing call to action shared by most pages. */
export function CallToAction({ title = "Have a project in mind?" }: { title?: string }) {
  return (
    <Reveal>
      <section className="cta panel">
        <div className="cta__grid" aria-hidden="true" />
        <h2 className="cta__title">
          <span className="glitch" data-text={title}>
            {title}
          </span>
        </h2>
        <p className="lede">
          Tell us what you want to build. We reply with questions, a rough plan and an honest view of
          what it takes.
        </p>
        <div className="btn-row">
          <ButtonLink href="/contact" solid>
            Start a project
          </ButtonLink>
          <ButtonLink href="/portfolio">See our work</ButtonLink>
        </div>
      </section>
    </Reveal>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <nav className="footer__nav" aria-label="Footer">
        {nav.map((item) => (
          <Link key={item.href} href={item.href}>
            {item.label}
          </Link>
        ))}
      </nav>
      <p>
        © {new Date().getFullYear()} {site.name}
      </p>
    </footer>
  );
}
