import type { ServiceId } from "@/lib/services";

/** Animated line icon for each service. */
export default function ServiceGlyph({ id }: { id: ServiceId }) {
  return (
    <svg className="glyph" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      {id === "web" && (
        <>
          <rect x="5" y="10" width="54" height="44" />
          <path d="M5 21h54" />
          <path d="M12 30h22M12 37h30M12 44h16" pathLength={100} data-draw />
          <rect x="44" y="30" width="9" height="14" data-pulse />
          <rect x="10" y="14" width="3" height="3" fill="currentColor" stroke="none" data-amber />
        </>
      )}
      {id === "app" && (
        <>
          <path d="M32 6l24 12-24 12L8 18z" data-bob />
          <path d="M8 30l24 12 24-12" data-bob style={{ animationDelay: "-1s" }} />
          <path d="M8 42l24 12 24-12" data-bob style={{ animationDelay: "-2s" }} />
          <path d="M32 30v24" strokeDasharray="2 4" data-pulse />
        </>
      )}
      {id === "mobile" && (
        <>
          <rect x="19" y="4" width="26" height="56" rx="4" />
          <path d="M28 9h8" />
          <path d="M25 22h14M25 29h10M25 36h14" pathLength={100} data-draw />
          <circle cx="32" cy="52" r="2" fill="currentColor" stroke="none" data-amber data-pulse />
          <path d="M51 24a11 11 0 010 16" data-pulse />
          <path d="M56 19a18 18 0 010 26" data-pulse style={{ animationDelay: "-0.6s" }} />
        </>
      )}
      {id === "bot" && (
        <>
          <circle cx="32" cy="34" r="27" strokeDasharray="3 7" data-spin />
          <rect x="15" y="22" width="34" height="26" rx="3" />
          <path d="M32 22v-9" />
          <circle cx="32" cy="10" r="3" fill="currentColor" data-amber data-pulse />
          <rect x="22" y="30" width="5" height="5" fill="currentColor" stroke="none" data-pulse />
          <rect x="37" y="30" width="5" height="5" fill="currentColor" stroke="none" data-pulse />
          <path d="M24 42h16" pathLength={100} data-draw />
        </>
      )}
    </svg>
  );
}
