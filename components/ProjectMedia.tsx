import Image from "next/image";
import type { Media } from "@/lib/projects";
import MockScreen from "./MockScreen";

/** Renders one project picture, whether it is a real image file or generated placeholder art. */
export default function ProjectMedia({
  media,
  accent,
  sizes = "(max-width: 860px) 100vw, 60vw",
}: {
  media: Media;
  accent?: string;
  /** How wide the picture is shown, so the browser fetches a sharp enough file. */
  sizes?: string;
}) {
  if (media.kind === "image") {
    return (
      <Image
        src={media.src}
        alt={media.alt}
        width={media.width}
        height={media.height}
        sizes={sizes}
      />
    );
  }
  return <MockScreen variant={media.variant} seed={media.seed} accent={accent} label={media.caption} />;
}
