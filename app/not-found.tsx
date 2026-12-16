import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";
import { Icon, type IconName } from "@/components/icon";
import { levels } from "@/content/school";

export const metadata: Metadata = { title: "Page not found" };

/** "Room 404" does not exist, so the visitor picks a classroom door: one for each level. */
export default function NotFound() {
  return (
    <section className="lost">
      <div className="wrap">
        <p className="lost-sign">Room 404</p>
        <h1>Wrong classroom</h1>
        <p className="lead">This page doesn&apos;t exist or has moved. Open a door to find the right level.</p>
      </div>
      <nav className="corridor" aria-label="Education levels">
        {levels.map((l) => (
          <Link key={l.slug} href={`/academics/${l.slug}`} className="door" style={{ "--c": l.color } as CSSProperties}>
            <span className="door-name">{l.name}</span>
            <span className="door-frame">
              <span className="door-leaf"><span className="door-window"><Icon name={l.slug as IconName} /></span></span>
            </span>
          </Link>
        ))}
      </nav>
      <div className="wrap actions">
        <Link href="/" className="btn btn-primary">Home page</Link>
        <Link href="/contact" className="btn">Contact us</Link>
      </div>
    </section>
  );
}
