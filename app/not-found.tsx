import { ButtonLink } from "@/components/Chrome";

export default function NotFound() {
  return (
    <section className="lost">
      <p className="lost__code">404</p>
      <h1 className="h2">This page is off the chart</h1>
      <p className="lede">The address may be mistyped, or the page has moved.</p>
      <div className="btn-row">
        <ButtonLink href="/" solid>
          Go to the home page
        </ButtonLink>
        <ButtonLink href="/portfolio">See our work</ButtonLink>
      </div>
    </section>
  );
}
