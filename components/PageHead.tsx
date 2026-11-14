import type { ReactNode } from "react";
import Scramble from "./Scramble";

/** Opening block for inner pages: oversized glitching title, short intro and action buttons. */
export default function PageHead({
  title,
  ghost,
  lede,
  children,
}: {
  title: string;
  ghost: string;
  lede: string;
  children?: ReactNode;
}) {
  return (
    <header className="page-head">
      <span className="page-head__ghost" aria-hidden="true">
        {ghost}
      </span>
      <h1 className="page-head__title">
        <span className="glitch" data-text={title}>
          <Scramble text={title} />
        </span>
      </h1>
      <div className="page-head__row">
        <p className="lede">{lede}</p>
        {children && <div className="btn-row">{children}</div>}
      </div>
    </header>
  );
}
