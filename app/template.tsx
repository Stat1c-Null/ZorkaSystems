/** Re-mounts on every navigation, so each page arrives with a wipe transition. */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div className="page__wipe" aria-hidden="true" />
      <div className="page">{children}</div>
    </>
  );
}
