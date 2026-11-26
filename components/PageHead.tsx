import type { ReactNode } from "react";

/** Opening block for inner pages: title, short intro, action buttons and a faint watermark word. */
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
      <h1 className="page-head__title">{title}</h1>
      <div className="page-head__row">
        <p className="lede">{lede}</p>
        {children && <div className="btn-row">{children}</div>}
      </div>
    </header>
  );
}
