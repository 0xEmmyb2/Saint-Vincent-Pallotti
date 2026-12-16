import Link from "next/link";
import { Reach } from "@/components/reach";

export function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="wrap">
        <h2>Come and see the school</h2>
        <p>Walk through the classrooms, meet the teachers and ask anything. Send a message to arrange a day.</p>
        <div className="actions">
          <Link className="btn btn-primary" href="/register">Register a student</Link>
          <Link className="btn" href="/contact">Contact us</Link>
        </div>
        <Reach />
      </div>
    </section>
  );
}
