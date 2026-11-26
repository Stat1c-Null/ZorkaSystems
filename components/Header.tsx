"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type CSSProperties } from "react";
import { nav, site } from "@/lib/site";
import { Brand } from "./Chrome";

/** Site header: logo, page links and the main call to action. Collapses to a menu sheet on small screens. */
export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", open);
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.classList.remove("menu-open");
    };
  }, [open]);

  const isCurrent = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
  const close = () => setOpen(false);

  return (
    <>
      <header className="header">
        <Brand onClick={close} />

        <nav className="header__nav" aria-label="Main">
          {nav
            .filter((item) => item.href !== "/")
            .map((item) => (
              <Link key={item.href} href={item.href} aria-current={isCurrent(item.href) ? "page" : undefined}>
                {item.label}
              </Link>
            ))}
        </nav>

        <Link href="/contact" className="btn btn--solid btn--sm header__cta">
          Start a project
        </Link>

        <button
          type="button"
          className="menu-btn"
          aria-expanded={open}
          aria-controls="site-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          <i />
          <i />
          <i />
        </button>

        <span className="header__progress" aria-hidden="true" />
      </header>

      <div id="site-menu" className={`menu${open ? " is-open" : ""}`} inert={!open}>
        <nav aria-label="Main, small screen">
          <ul className="menu__list">
            {nav.map((item, i) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="menu__link"
                  style={{ "--i": i } as CSSProperties}
                  aria-current={isCurrent(item.href) ? "page" : undefined}
                  onClick={close}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="menu__aside">
          <p>Tell us what you want to build. We reply with next steps, not a sales deck.</p>
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <Link href="/contact" className="btn btn--solid" onClick={close}>
            Start a project
            <span className="btn__chev" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </>
  );
}
