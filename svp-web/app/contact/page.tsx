import type { Metadata } from "next";
import Link from "next/link";
import { school } from "@/content/school";
import { ContactForm } from "./form";

export const metadata: Metadata = { title: "Contact us", description: "Send a message or plan a visit to Saint Vincent Pallotti School in Masaka, Kigali." };

const map = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("Saint Vincent Pallotti School Masaka Kicukiro Kigali")}`;

const questions = [
  ["How do I register a student?", "Fill in the registration form. You get a reference straight away. The place is confirmed once the school accepts the application."],
  ["What should I bring when I visit?", "The last school report if your child has one, a copy of the birth certificate, two passport photos and your application reference."],
  ["Is the registration fee refunded?", "No. It is paid once for each student and is not refunded, even if the student does not join the school."],
  ["Do I pay anything online?", "No. Nothing on this website takes a payment."],
  ["Which level is right for my child?", "Read our short guide for parents, or pick “Choosing a level” in the message form and tell us about your child."],
];

export default function ContactPage() {
  return (
    <>
      <section className="register">
        <div className="wrap register-grid">
          <div className="register-side">
            <h1>Contact us</h1>
            <p className="lead">Ask a question or arrange a day to see the school.</p>
            <dl className="reach">
              <div><dt>Where we are</dt><dd>{school.place}<br /><a href={map}>Find us on Google Maps</a></dd></div>
              {school.phone && <div><dt>Phone</dt><dd><a href={`tel:${school.phone.replace(/\s/g, "")}`}>{school.phone}</a></dd></div>}
              {school.email && <div><dt>Email</dt><dd><a href={`mailto:${school.email}`}>{school.email}</a></dd></div>}
              <div><dt>Social media</dt><dd><a href={school.instagram}>Instagram</a><br /><a href={school.facebook}>Facebook</a></dd></div>
            </dl>
          </div>
          <ContactForm />
        </div>
      </section>
      <section className="band">
        <div className="wrap staff-group">
          <div>
            <h2>Common questions</h2>
            <Link href="/blog/choosing-the-right-level" className="btn">Guide to the levels</Link>
          </div>
          <div className="faq">
            {questions.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
          </div>
        </div>
      </section>
    </>
  );
}
