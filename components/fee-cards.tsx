"use client";

import Link from "next/link";
import { useState } from "react";
import { fees, feesConfirmed, levels, registrationFeeText, termsPerYear } from "@/content/school";

const money = new Intl.NumberFormat("en-US");

export function FeeCards() {
  const [yearly, setYearly] = useState(false);
  return (
    <div>
      <div className="toggle" role="group" aria-label="Show fees by">
        <button type="button" aria-pressed={!yearly} onClick={() => setYearly(false)}>Per term</button>
        <button type="button" aria-pressed={yearly} onClick={() => setYearly(true)}>Per year</button>
      </div>
      {!feesConfirmed && (
        <p className="draft-note">
          <strong>Draft amounts.</strong> These are examples until the school confirms its fees. Please don&apos;t pay from this page.
        </p>
      )}
      <div className="fee-grid">
        {fees.map((f) => {
          const level = levels.find((l) => l.slug === f.slug)!;
          const termly = f.per === "term";
          const amount = termly && yearly ? f.amount * termsPerYear : f.amount;
          const period = !termly ? "whole programme" : yearly ? `per year, ${termsPerYear} terms` : "per term";
          return (
            <article key={f.slug} className="fee" data-featured={f.slug === "secondary"}>
              <h3>{level.name}</h3>
              <p className="fee-years">{level.years}</p>
              <p className="fee-amount"><span>RWF</span> {money.format(amount)}</p>
              <p className="fee-per">{period}{!feesConfirmed && " (draft)"}</p>
              <ul>{f.includes.map((x) => <li key={x}>{x}</li>)}</ul>
              <Link href={`/academics/${f.slug}`} className="btn">About {level.name}</Link>
            </article>
          );
        })}
      </div>
      <div className="reg-fee">
        <div>
          <h3>Registration fee</h3>
          <p>Paid once for each student, on top of the fees above. <strong>It is not refunded</strong>, even if the student does not join.</p>
        </div>
        <p className="reg-fee-amount">{registrationFeeText}</p>
      </div>
    </div>
  );
}
