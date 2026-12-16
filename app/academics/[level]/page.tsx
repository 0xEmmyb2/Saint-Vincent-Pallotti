import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Contact } from "@/components/contact";
import { fees, feesConfirmed, levels, registrationFeeText } from "@/content/school";

export function generateStaticParams() {
  return levels.map((l) => ({ level: l.slug }));
}

export async function generateMetadata({ params }: PageProps<"/academics/[level]">): Promise<Metadata> {
  const { level } = await params;
  const l = levels.find((x) => x.slug === level);
  return l ? { title: l.name, description: l.intro } : {};
}

export default async function LevelPage({ params }: PageProps<"/academics/[level]">) {
  const { level } = await params;
  const l = levels.find((x) => x.slug === level);
  if (!l) notFound();
  const fee = fees.find((f) => f.slug === l.slug);

  return (
    <div style={{ "--c": l.color } as React.CSSProperties}>
      <section className="level-hero">
        <div className="wrap split">
          <div>
            <p className="level-hero-years">{l.years}</p>
            <h1>{l.name}</h1>
            <p>{l.intro}</p>
            <div className="actions">
              <Link href={`/register?level=${l.slug}`} className="btn btn-light">Register for {l.name}</Link>
              <Link href="/fees" className="btn btn-ghost">See the fees</Link>
            </div>
          </div>
          {l.photo && (
            <div className="photo">
              <Image src={l.photo.src} alt={l.photo.alt} fill preload sizes="(max-width: 1000px) 100vw, 560px" style={{ objectPosition: l.photo.focus }} />
            </div>
          )}
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <h2>What learners do</h2>
          <div className="learn">
            {l.learn.map((x) => <div key={x.title}><h3>{x.title}</h3><p>{x.text}</p></div>)}
          </div>
          <div className="facts">
            <div><h3>What comes next</h3><p>{l.next}</p></div>
            {fee && (
              <div>
                <h3>Fees</h3>
                <p>
                  RWF {fee.amount.toLocaleString("en-US")} {fee.per === "term" ? "per term" : "for the programme"}
                  {!feesConfirmed && " (draft, to be confirmed by the school)"}. <Link href="/fees">All fees</Link>
                </p>
                <p>Registration fee: {registrationFeeText.replace("Amount to", "to")}. Paid once and not refunded.</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {l.steps && (
        <section className="band">
          <div className="wrap staff-group">
            <h2>{l.steps.title}</h2>
            <ol className="steps">{l.steps.items.map((s) => <li key={s}><h3>{s}</h3></li>)}</ol>
          </div>
        </section>
      )}

      {l.gallery && (
        <section className="band">
          <div className="wrap">
            <h2>See the training</h2>
            <div className="gallery">
              {l.gallery.map((g) => (
                <div key={g.src} className="photo"><Image src={g.src} alt={g.alt} fill sizes="(max-width: 640px) 100vw, 590px" style={{ objectPosition: g.focus }} /></div>
              ))}
            </div>
          </div>
        </section>
      )}

      <nav className="band others" aria-label="Other levels">
        <div className="wrap">
          <h2>Other levels</h2>
          <div>{levels.filter((x) => x.slug !== l.slug).map((x) => <Link key={x.slug} href={`/academics/${x.slug}`} className="btn">{x.name}</Link>)}</div>
        </div>
      </nav>
      <Contact />
    </div>
  );
}
