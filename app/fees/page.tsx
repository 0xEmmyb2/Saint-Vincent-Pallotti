import type { Metadata } from "next";
import Link from "next/link";
import { Contact } from "@/components/contact";
import { FeeCards } from "@/components/fee-cards";
import { extras } from "@/content/school";

export const metadata: Metadata = { title: "Fees", description: "School fees for daycare, kindergarten, primary, secondary, special needs, Cambridge and TVET." };

const steps = [
  ["Register", "Fill in the online form. You get a reference straight away."],
  ["Visit", "See the school and bring the last report and a copy of the birth certificate."],
  ["Assessment", "A short placement test or conversation, depending on the level."],
  ["Enrol", "Accept the place and collect the uniform list."],
];

export default function FeesPage() {
  return (
    <>
      <section className="band fees-band page-top">
        <div className="wrap center">
          <h1>School fees</h1>
          <p className="lead">One amount for each level, with what it covers.</p>
          <FeeCards />
        </div>
      </section>
      <section className="band">
        <div className="wrap staff-group">
          <h2>Paid separately</h2>
          <table>
            <thead><tr><th scope="col">Item</th><th scope="col">When</th></tr></thead>
            <tbody>{extras.map((e) => <tr key={e.item}><th scope="row">{e.item}</th><td>{e.note}</td></tr>)}</tbody>
          </table>
        </div>
      </section>
      <section className="band">
        <div className="wrap staff-group">
          <div>
            <h2>How to join</h2>
            <Link href="/register" className="btn btn-primary">Register a student</Link>
          </div>
          <ol className="steps">{steps.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ol>
        </div>
      </section>
      <Contact />
    </>
  );
}
