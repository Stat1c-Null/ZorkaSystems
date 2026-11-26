/**
 * Site-wide background: a still starfield with two slow glows, all in CSS.
 * It used to be a full-screen canvas redrawn 30 times a second; nothing here runs script.
 */
export default function Backdrop() {
  return (
    <div className="backdrop" aria-hidden="true">
      <div className="backdrop__glow backdrop__glow--a" />
      <div className="backdrop__glow backdrop__glow--b" />
      <div className="backdrop__stars" />
    </div>
  );
}
