"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type CSSProperties } from "react";
import { nav, site } from "@/lib/site";

/** Collapsed hamburger in the frame corner that opens a full-screen navigation overlay. */
export default function Menu() {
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

  return (
    <>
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

      <div id="site-menu" className={`menu${open ? " is-open" : ""}`} inert={!open}>
        <nav aria-label="Main">
          <ul className="menu__list">
            {nav.map((item, i) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="menu__link"
                  style={{ "--i": i } as CSSProperties}
                  aria-current={isCurrent(item.href) ? "page" : undefined}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                  <small>{item.href}</small>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <aside className="menu__aside panel">
          <span className="tag">Open for new projects</span>
          <p>Tell us what you want to build. We reply with next steps, not a sales deck.</p>
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <Link href="/contact" className="btn btn--solid" onClick={() => setOpen(false)}>
            Start a project
            <span className="btn__chev" aria-hidden="true" />
          </Link>
        </aside>
      </div>
    </>
  );
}
