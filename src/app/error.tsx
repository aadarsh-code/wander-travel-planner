"use client";
export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <section className="wrap section">
      <h1>A detour along the way.</h1>
      <p>We couldn’t load this page.</p>
      <button onClick={reset} className="btn">
        Try again
      </button>
    </section>
  );
}
