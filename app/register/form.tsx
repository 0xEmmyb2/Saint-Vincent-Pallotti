"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useActionState, useEffect, useRef, useState } from "react";
import { BirthDate, Select } from "@/components/select";
import { entryPoints, levels, startTerms } from "@/content/school";
import { register, type RegisterState } from "./actions";

const starts = startTerms.map((value) => {
  const [label, hint] = value.split(", ");
  return { value, label, hint };
});
const relations = [
  { value: "Mother", label: "Mother" }, { value: "Father", label: "Father" }, { value: "Guardian", label: "Guardian" },
  { value: "Self", label: "I am the student" },
];
/** First year in the birth date list: the year of the last intake on offer. */
const lastYear = Math.max(...startTerms.map((t) => Number(t.slice(-4))));

type Name = keyof NonNullable<RegisterState["errors"]>;

export function RegisterForm() {
  const asked = useSearchParams().get("level") ?? "";
  const [state, action, pending] = useActionState(register, { attempt: 0 });
  const status = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (state.attempt) status.current?.focus();
  }, [state.attempt]);

  if (state.reference) {
    return (
      <div className="done" ref={status} tabIndex={-1} role="status">
        <svg viewBox="0 0 48 48" aria-hidden><circle cx="24" cy="24" r="23" /><path d="M14 25l7 7 14-15" /></svg>
        <h2>We have {state.student}&apos;s application</h2>
        <p>Your reference is</p>
        <p className="done-ref">{state.reference}</p>
        <p>Write it down or take a screenshot, and bring it when you visit. A place is only confirmed once the school accepts the application.</p>
        <p>The registration fee is paid to the school and is not refunded.</p>
        <Link href="/" className="btn">Back to the home page</Link>
      </div>
    );
  }
  return <Fields key={state.attempt} state={state} asked={asked} action={action} pending={pending} status={status} />;
}

function Fields({ state, asked, action, pending, status }: {
  state: RegisterState; asked: string; action: (f: FormData) => void; pending: boolean; status: React.RefObject<HTMLDivElement | null>;
}) {
  const v = state.values;
  const [level, setLevel] = useState(v?.level ?? (Object.hasOwn(entryPoints, asked) ? asked : ""));
  const err = state.errors ?? {};
  const count = Object.keys(err).length;

  const attrs = (name: Name) => ({
    id: name, name,
    "aria-invalid": err[name] ? (true as const) : undefined,
    "aria-describedby": err[name] ? `${name}-error` : undefined,
  });
  const error = (name: Name) => err[name] && <p className="field-error" id={`${name}-error`}>{err[name]}</p>;

  return (
    <form action={action} noValidate className="form">
      <div ref={status} tabIndex={-1} role="alert">
        {count > 0 && <p className="form-alert">{count === 1 ? "One answer needs" : `${count} answers need`} your attention. They are marked below.</p>}
        {state.problem && <p className="form-alert">{state.problem}</p>}
      </div>

      <fieldset>
        <legend>Level and start date</legend>
        <div className="field field-wide">
          <span className="label" id="level-label">Level</span>
          <div className="choices" role="radiogroup" aria-labelledby="level-label" aria-describedby={err.level ? "level-error" : undefined}>
            {levels.map((l) => (
              <label key={l.slug}>
                <input type="radio" name="level" value={l.slug} checked={level === l.slug} onChange={() => setLevel(l.slug)} />
                <span>{l.name}<small>{l.years}</small></span>
              </label>
            ))}
          </div>
          {error("level")}
        </div>
        <div className="field">
          <label htmlFor="entry">{level === "tvet" ? "Course" : "Class"}</label>
          <Select
            key={level} {...attrs("entry")} disabled={!level} placeholder={level ? "Choose" : "Choose a level first"}
            defaultValue={v?.level === level ? v.entry : entryPoints[level]?.length === 1 ? entryPoints[level][0] : ""}
            options={(entryPoints[level] ?? []).map((x) => ({ value: x, label: x }))}
          />
          {error("entry")}
        </div>
        <div className="field">
          <label htmlFor="start">Starting</label>
          <Select {...attrs("start")} defaultValue={v?.start} options={starts} />
          {error("start")}
        </div>
      </fieldset>

      <fieldset>
        <legend>The student</legend>
        <div className="field"><label htmlFor="firstName">First name</label><input {...attrs("firstName")} defaultValue={v?.firstName} autoComplete="off" />{error("firstName")}</div>
        <div className="field"><label htmlFor="lastName">Last name</label><input {...attrs("lastName")} defaultValue={v?.lastName} autoComplete="off" />{error("lastName")}</div>
        <div className="field" role="group" aria-labelledby="birth-label"><span className="label" id="birth-label">Date of birth</span><BirthDate {...attrs("birthDate")} defaultValue={v?.birthDate} lastYear={lastYear} />{error("birthDate")}</div>
        <div className="field">
          <span className="label" id="gender-label">Girl or boy</span>
          <div className="choices choices-two" role="radiogroup" aria-labelledby="gender-label" aria-describedby={err.gender ? "gender-error" : undefined}>
            {["Girl", "Boy"].map((x) => <label key={x}><input type="radio" name="gender" value={x} defaultChecked={v?.gender === x} /><span>{x}</span></label>)}
          </div>
          {error("gender")}
        </div>
        <div className="field field-wide"><label htmlFor="previousSchool">Current or last school <small>Optional</small></label><input {...attrs("previousSchool")} defaultValue={v?.previousSchool} /></div>
        <div className="field field-wide"><label htmlFor="needs">Anything that helps us support the student <small>Optional. Learning needs, health or languages</small></label><textarea rows={3} maxLength={1000} {...attrs("needs")} defaultValue={v?.needs} /></div>
      </fieldset>

      <fieldset>
        <legend>Parent or guardian</legend>
        <div className="field"><label htmlFor="parentName">Full name</label><input {...attrs("parentName")} defaultValue={v?.parentName} autoComplete="name" />{error("parentName")}</div>
        <div className="field">
          <label htmlFor="relation">Relationship to the student</label>
          <Select {...attrs("relation")} defaultValue={v?.relation} options={relations} />
          {error("relation")}
        </div>
        <div className="field"><label htmlFor="phone">Phone</label><input type="tel" {...attrs("phone")} defaultValue={v?.phone} autoComplete="tel" />{error("phone")}</div>
        <div className="field"><label htmlFor="email">Email <small>Optional</small></label><input type="email" {...attrs("email")} defaultValue={v?.email} autoComplete="email" />{error("email")}</div>
        <div className="field field-wide"><label htmlFor="message">Questions for the school <small>Optional</small></label><textarea rows={3} maxLength={1000} {...attrs("message")} defaultValue={v?.message} /></div>
      </fieldset>

      <div className="trap" aria-hidden><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>

      <div className="field">
        <label className="consent">
          <input type="checkbox" value="yes" {...attrs("consent")} />
          <span>I am allowed to give these details, and I agree that the school may use them to handle this application.</span>
        </label>
        {error("consent")}
      </div>
      <div className="field">
        <label className="consent">
          <input type="checkbox" value="yes" {...attrs("feeConsent")} />
          <span>I understand that the registration fee is not refunded, even if the student does not join the school.</span>
        </label>
        {error("feeConsent")}
      </div>
      <button className="btn btn-primary btn-big" disabled={pending}>{pending ? "Sending…" : "Send application"}</button>
    </form>
  );
}
