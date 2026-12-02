import Link from "next/link";

export default function NotFound() {
  return (
    <main id="top" className="skills-hero">
      <div className="container">
        <span className="kicker">404</span>
        <h1>
          Page not found<span className="dot">.</span>
        </h1>
        <p className="skills-sub">That page is not on this site. Head back home or browse the demo websites.</p>
        <div className="hero-ctas" style={{ marginTop: 28 }}>
          <Link className="btn btn-solid" href="/">
            Back home
          </Link>
          <Link className="btn btn-glass" href="/demos/">
            View demos
          </Link>
        </div>
      </div>
    </main>
  );
}
