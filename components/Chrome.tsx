import Link from "next/link";
import type { ReactNode } from "react";
import { nav, site } from "@/lib/site";
import LogoMark from "./LogoMark";
import Reveal from "./Reveal";

/** The logo and company name, linking home. Used in the header and the footer. */
export function Brand({ onClick }: { onClick?: () => void }) {
  return (
    <Link href="/" className="brand" aria-label={`${site.name}, home`} onClick={onClick}>
      <LogoMark />
      <span>{site.name}</span>
    </Link>
  );
}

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
        <h2 className="cta__title">{title}</h2>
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
      <div className="footer__top">
        <div className="footer__brand">
          <Brand />
          <p>{site.description}</p>
        </div>
        <nav className="footer__col" aria-label="Footer">
          <h2>Pages</h2>
          {nav.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="footer__col">
          <h2>Start a conversation</h2>
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <Link href="/contact">Tell us about your project</Link>
        </div>
      </div>
      <div className="footer__base">
        <p>
          © {new Date().getFullYear()} {site.name}
        </p>
        <p>{site.tagline}</p>
      </div>
    </footer>
  );
}
