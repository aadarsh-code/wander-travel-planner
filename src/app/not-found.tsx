import Image from "next/image";
import Link from "next/link";
export default function NotFound() {
  return (
    <section className="cover photo">
      <Image
        src="/images/patagonia-0.webp"
        fill
        sizes="100vw"
        preload
        alt="Mountain wilderness in Patagonia"
      />
      <div className="wrap stack">
        <p className="label">404 / Off the trail</p>
        <h1>
          Looks like we took
          <br />a wrong turn.
        </h1>
        <p>Even the best adventures come with unexpected detours.</p>
        <Link href="/" className="btn accent">
          Back to Home
        </Link>
      </div>
    </section>
  );
}
