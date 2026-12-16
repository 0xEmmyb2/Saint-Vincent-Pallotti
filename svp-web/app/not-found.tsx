import Link from "next/link";
import { levels } from "@/content/school";

export default function NotFound() {
  return (
    <section className="contact">
      <div className="wrap">
        <h1>This page isn&apos;t here</h1>
        <p>It may have moved. Go back to the home page, or choose a level.</p>
        <div className="actions">
          <Link href="/" className="btn btn-primary">Home page</Link>
          {levels.map((l) => <Link key={l.slug} href={`/academics/${l.slug}`} className="btn">{l.name}</Link>)}
        </div>
      </div>
    </section>
  );
}
