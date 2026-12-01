import Link from "next/link";
import { ResponsiveImage } from "@/components/responsive-image";

export default function NotFound() {
  return (
    <main className="not-found">
      <Link prefetch={false} className="not-found-brand" href="/" aria-label="Bend Bali home">
        <ResponsiveImage src="/images/bend-logo.jpg" alt="Bend Stretch Studio" sizes="140px" />
      </Link>
      <h1>This page is out of reach.</h1>
      <p>The page you requested does not exist. Return to the studio’s home page.</p>
      <Link prefetch={false} className="button button-dark" href="/">
        Back to home
      </Link>
    </main>
  );
}
