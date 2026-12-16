import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { Reach } from "@/components/reach";
import { registrationFeeText } from "@/content/school";
import { RegisterForm } from "./form";

export const metadata: Metadata = { title: "Register a student", description: "Apply online for a place at Saint Vincent Pallotti School, Masaka." };

export default function RegisterPage() {
  return (
    <section className="register">
      <div className="wrap register-grid">
        <div className="register-side">
          <h1>Register a student</h1>
          <p className="lead">It takes about five minutes. There is nothing to pay on this page.</p>
          <h2>Bring these when you visit</h2>
          <ul className="ticks">
            <li>Last school report, if there is one</li>
            <li>Copy of the birth certificate</li>
            <li>Two passport photos</li>
            <li>Your application reference</li>
          </ul>
          <div className="reg-note">
            <h2>Registration fee</h2>
            <p>{registrationFeeText}. Paid once to the school, not on this website. <strong>It is not refunded.</strong></p>
          </div>
          <p><Link href="/fees">See the fees</Link></p>
          <div className="reg-help"><h2>Need help?</h2><Reach /></div>
        </div>
        <Suspense fallback={<div className="form form-loading" />}>
          <RegisterForm />
        </Suspense>
      </div>
    </section>
  );
}
