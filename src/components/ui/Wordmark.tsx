import Link from "next/link";

export default function Wordmark() {
  return (
    <Link href="/" className="brand home-link" aria-label="WANDER. Home">
      <svg viewBox="0 0 48 48" aria-hidden="true" fill="none">
        <circle
          cx="24"
          cy="24"
          r="17.6"
          stroke="currentColor"
          strokeWidth="1.1"
        />
        <path
          d="M24 1v9m0 28v9M1 24h9m28 0h9M10 10l4 4m20 20 4 4"
          stroke="currentColor"
          strokeWidth="1.1"
        />
        <path
          d="m40 8-11.8 20.2L8 40l11.8-20.2Z"
          stroke="currentColor"
          strokeWidth="1.3"
        />
        <path d="m40 8-11.8 20.2-8.4-8.4Z" fill="currentColor" />
      </svg>
      WANDER<span>.</span>
    </Link>
  );
}
