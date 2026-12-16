import Link from "next/link";
import { Crest } from "@/components/logo";
import { WhatsAppIcon } from "@/components/reach";
import { levels, school, telHref, whatsappHref } from "@/content/school";

const columns = [
  { title: "Education", links: levels.map((l) => ({ label: l.name, href: `/academics/${l.slug}` })) },
  { title: "School", links: [{ label: "Our story", href: "/#story" }, { label: "Staff", href: "/staff" }, { label: "Results", href: "/#results" }] },
  { title: "News", links: [{ label: "Announcements", href: "/announcements" }, { label: "Blog", href: "/blog" }, { label: "Instagram", href: school.instagram }, { label: "Facebook", href: school.facebook }] },
  {
    title: "Admissions",
    links: [
      { label: "Register a student", href: "/register" },
      { label: "Fees", href: "/fees" },
      { label: "Contact us", href: "/contact" },
      { label: `Call ${school.phone}`, href: telHref },
      { label: "WhatsApp", href: whatsappHref },
      ...(school.email ? [{ label: school.email, href: `mailto:${school.email}` }] : []),
    ],
  },
];

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-sheet">
        <div className="footer-top">
          <div className="footer-about">
            <Link href="/" className="brand"><Crest /><span>Saint Vincent Pallotti<span className="motto">{school.motto}</span></span></Link>
            <p>A Catholic school in {school.place}, run by the Pallottine Missionary Sisters.</p>
          </div>
          <nav className="footer-links" aria-label="Footer">
            {columns.map((c) => (
              <div key={c.title}>
                <h2>{c.title}</h2>
                <ul>{c.links.map((l) => <li key={l.label}><Link href={l.href}>{l.label}</Link></li>)}</ul>
              </div>
            ))}
          </nav>
        </div>
        <div className="footer-bar">
          <p>© Saint Vincent Pallotti</p>
          <p>
            Built by CYUBAHIRO Emmy
            <a href="https://wa.me/250789744198" target="_blank" rel="noopener"><WhatsAppIcon />WhatsApp 0789 744 198</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
