"use client";

import { useRef, useState } from "react";
import type { Media } from "@/lib/projects";
import ProjectMedia from "./ProjectMedia";

/** Picture grid for a project page. Clicking a picture opens it full screen. */
export default function Gallery({ items, accent }: { items: Media[]; accent: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState(0);
  const step = (by: number) => setActive((i) => (i + by + items.length) % items.length);

  return (
    <>
      <div className="gallery">
        {items.map((media, i) => (
          <button
            key={i}
            type="button"
            className="gallery__item panel"
            aria-label={`View larger: ${media.caption}`}
            onClick={() => {
              setActive(i);
              dialog.current?.showModal();
            }}
          >
            <ProjectMedia media={media} accent={accent} sizes={i === 0 ? "100vw" : undefined} />
            <span className="gallery__cap">{media.caption}</span>
          </button>
        ))}
      </div>

      <dialog
        ref={dialog}
        className="lightbox"
        aria-label="Project pictures"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
      >
        <div className="lightbox__stage">
          <ProjectMedia key={active} media={items[active]} accent={accent} sizes="100vw" />
        </div>
        <div className="lightbox__bar">
          <p aria-live="polite">
            {items[active].caption}{" "}
            <span className="muted">
              {active + 1} of {items.length}
            </span>
          </p>
          <div className="btn-row">
            <button type="button" className="btn" onClick={() => step(-1)}>
              Previous
            </button>
            <button type="button" className="btn" onClick={() => step(1)}>
              Next
            </button>
            <button type="button" className="btn btn--solid" onClick={() => dialog.current?.close()}>
              Close
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}
