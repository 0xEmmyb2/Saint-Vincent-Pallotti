import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Contact } from "@/components/contact";
import { levels, management, media, support, teachers, type StaffMember } from "@/content/school";

export const metadata: Metadata = { title: "Staff", description: "Management, teachers for each level and support staff at Saint Vincent Pallotti School, Masaka." };

const sections = teachers.map((t) => ({ ...t, info: levels.find((l) => l.slug === t.level)! }));

function Portrait({ person, sizes }: { person: StaffMember; sizes: string }) {
  return (
    <div className="portrait">
      {person.photo ? (
        <Image src={person.photo} alt={person.name ?? ""} fill sizes={sizes} />
      ) : (
        <svg viewBox="0 0 80 80" aria-hidden><circle cx="40" cy="34" r="13" /><path d="M12 80c0-17 12-27 28-27s28 10 28 27z" /></svg>
      )}
    </div>
  );
}

function Rows({ people }: { people: StaffMember[] }) {
  return (
    <ul className="staff-rows">
      {people.map((p) => (
        <li key={p.role}>
          {p.photo && <Portrait person={p} sizes="56px" />}
          <h3>{p.name ?? p.role}</h3>
          <p>{p.name ? `${p.role}. ${p.does}` : p.does}</p>
        </li>
      ))}
    </ul>
  );
}

export default function StaffPage() {
  return (
    <>
      <section className="band page-top">
        <div className="wrap split">
          <div>
            <h1>The people who look after your child</h1>
            <p className="lead">Meet the management team, then find the teachers for each level.</p>
          </div>
          <div className="photo">
            <Image src={media.graduation.src} alt={media.graduation.alt} fill preload sizes="(max-width: 1000px) 100vw, 560px" style={{ objectPosition: media.graduation.focus }} />
          </div>
        </div>
      </section>

      <nav className="jump" aria-label="Staff sections">
        <div className="wrap">
          <a href="#management">Management</a>
          {sections.map((s) => <a key={s.level} href={`#${s.level}`}>{s.info.name}</a>)}
          <a href="#support">Support</a>
        </div>
      </nav>

      <section id="management" className="band band-flush">
        <div className="wrap">
          <h2>School management</h2>
          <ul className="managers">
            {management.map((p) => (
              <li key={p.role}>
                <Portrait person={p} sizes="(max-width: 560px) 50vw, 280px" />
                <h3>{p.name ?? p.role}</h3>
                <p>{p.name ? `${p.role}. ${p.does}` : p.does}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {sections.map((s) => (
        <section key={s.level} id={s.level} className="band staff-level" style={{ "--c": s.info.color } as React.CSSProperties}>
          <div className="wrap staff-group">
            <div>
              <h2>{s.info.name}</h2>
              <p>{s.info.years}</p>
              <Link href={`/academics/${s.level}`}>About this level</Link>
            </div>
            <Rows people={s.people} />
          </div>
        </section>
      ))}

      <section id="support" className="band">
        <div className="wrap staff-group">
          <h2>Support staff</h2>
          <Rows people={support} />
        </div>
      </section>
      <Contact />
    </>
  );
}
