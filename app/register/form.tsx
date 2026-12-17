"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useActionState, useEffect, useRef, useState } from "react";
import { dateOk, emailOk, phoneOk } from "@/lib/form";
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
type Errors = NonNullable<RegisterState["errors"]>;

/** The form in four short steps. Everything is still sent together at the end. */
const STEPS: { title: string; short: string; fields: Name[] }[] = [
  { title: "Level and start date", short: "Level", fields: ["level", "entry", "start"] },
  { title: "The student", short: "Student", fields: ["firstName", "lastName", "birthDate", "gender"] },
  { title: "Parent or guardian", short: "Parent", fields: ["parentName", "relation", "phone", "email"] },
  { title: "Check and send", short: "Send", fields: ["consent", "feeConsent"] },
];
const LAST = STEPS.length - 1;
const stepOf = (name: string) => Math.max(0, STEPS.findIndex((s) => s.fields.includes(name as Name)));

/** The same checks the server makes, so a parent hears about a mistake on the step where it is. */
function check(step: number, f: FormData): Errors {
  const get = (k: string) => String(f.get(k) ?? "").trim();
  const e: Errors = {};
  if (step === 0) {
    const level = get("level");
    if (!Object.hasOwn(entryPoints, level)) e.level = "Choose a level.";
    else if (!entryPoints[level].includes(get("entry"))) e.entry = "Choose a class or course.";
    if (!startTerms.includes(get("start"))) e.start = "Choose when the student would start.";
  }
  if (step === 1) {
    if (!get("firstName")) e.firstName = "Enter the student's first name.";
    if (!get("lastName")) e.lastName = "Enter the student's last name.";
    const born = dateOk(get("birthDate")) ? Date.parse(get("birthDate")) : NaN;
    const age = (Date.now() - born) / 31_557_600_000;
    if (!(age > (get("level") === "daycare" ? 0 : 2) && age < 60)) e.birthDate = "Check the day, month and year of birth.";
    if (!["Girl", "Boy"].includes(get("gender"))) e.gender = "Choose one.";
  }
  if (step === 2) {
    if (!get("parentName")) e.parentName = "Enter the parent or guardian's name.";
    if (!get("relation")) e.relation = "Choose one.";
    if (!phoneOk(get("phone"))) e.phone = "Enter a phone number we can call, for example 078 000 0000.";
    if (get("email") && !emailOk(get("email"))) e.email = "Check the email address.";
  }
  if (step === 3) {
    if (get("consent") !== "yes") e.consent = "Please agree so we can handle the application.";
    if (get("feeConsent") !== "yes") e.feeConsent = "Please confirm you understand the registration fee.";
  }
  return e;
}

function Review({ data, go }: { data: FormData; go: (step: number) => void }) {
  const get = (k: string) => String(data.get(k) ?? "").trim();
  const level = levels.find((l) => l.slug === get("level"));
  const born = get("birthDate");
  const groups: { step: number; rows: [string, string][] }[] = [
    { step: 0, rows: [["Level", level?.name ?? ""], [get("level") === "tvet" ? "Course" : "Class", get("entry")], ["Starting", get("start")]] },
    { step: 1, rows: [
      ["Student", `${get("firstName")} ${get("lastName")}`],
      ["Date of birth", dateOk(born) ? new Date(`${born}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }) : ""],
      ["Girl or boy", get("gender")],
      ...(get("previousSchool") ? [["Last school", get("previousSchool")] as [string, string]] : []),
      ...(get("needs") ? [["Support", get("needs")] as [string, string]] : []),
    ] },
    { step: 2, rows: [
      ["Parent or guardian", `${get("parentName")}${get("relation") ? ` (${relations.find((r) => r.value === get("relation"))?.label ?? get("relation")})` : ""}`],
      ["Phone", get("phone")],
      ...(get("email") ? [["Email", get("email")] as [string, string]] : []),
      ...(get("message") ? [["Questions", get("message")] as [string, string]] : []),
    ] },
  ];
  return (
    <div className="review">
      {groups.map((g) => (
        <section key={g.step}>
          <div className="review-head">
            <h3>{STEPS[g.step].title}</h3>
            <button type="button" className="review-edit" onClick={() => go(g.step)}>Edit<span className="sr-only"> {STEPS[g.step].title.toLowerCase()}</span></button>
          </div>
          <dl>{g.rows.map(([k, val]) => <div key={k}><dt>{k}</dt><dd>{val}</dd></div>)}</dl>
        </section>
      ))}
    </div>
  );
}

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
  const server = state.errors ?? {};
  const serverCount = Object.keys(server).length;
  // After a refused send, open the first step with something to fix.
  const firstWrong = serverCount ? Math.min(...Object.keys(server).map(stepOf)) : 0;
  const [step, setStep] = useState(serverCount ? firstWrong : state.attempt ? LAST : 0);
  const [reached, setReached] = useState(state.attempt ? LAST : 0);
  const [local, setLocal] = useState<Errors | null>(null);
  const [snapshot, setSnapshot] = useState<FormData | null>(null);
  const form = useRef<HTMLFormElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);
  const err: Errors = local ?? server;
  const count = Object.keys(err).length;

  useEffect(() => {
    if (!moved.current) return;
    heading.current?.focus({ preventScroll: true });
    const top = form.current?.getBoundingClientRect().top ?? 0;
    if (top < 90) window.scrollBy({ top: top - 110, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }, [step]);

  const go = (to: number) => {
    moved.current = true;
    setLocal(null);
    if (to === LAST && form.current) setSnapshot(new FormData(form.current));
    setStep(to);
  };
  const next = () => {
    if (!form.current) return;
    const found = check(step, new FormData(form.current));
    if (Object.keys(found).length) {
      setLocal(found);
      status.current?.focus();
      return;
    }
    setReached((r) => Math.max(r, step + 1));
    go(step + 1);
  };

  const attrs = (name: Name) => ({
    id: name, name,
    "aria-invalid": err[name] ? (true as const) : undefined,
    "aria-describedby": err[name] ? `${name}-error` : undefined,
  });
  const error = (name: Name) => err[name] && <p className="field-error" id={`${name}-error`}>{err[name]}</p>;

  return (
    <form
      ref={form} action={action} noValidate className="form"
      onSubmit={(e) => {
        // Enter in a field moves on instead of sending early. The last step checks before sending.
        const f = new FormData(e.currentTarget);
        if (step < LAST) { e.preventDefault(); next(); return; }
        const found = check(LAST, f);
        if (Object.keys(found).length) { e.preventDefault(); setLocal(found); status.current?.focus(); }
      }}
    >
      <ol className="form-steps" aria-label="Registration steps">
        {STEPS.map((s, i) => (
          <li key={s.short} data-state={i === step ? "now" : i < step || i <= reached ? "done" : "later"} aria-current={i === step ? "step" : undefined}>
            <button type="button" disabled={i > reached || i === step} onClick={() => go(i)}>
              <span className="form-step-n" aria-hidden>{i < step || (i <= reached && i !== step) ? "✓" : i + 1}</span>
              <span className="form-step-name">{s.short}<span className="sr-only">: {s.title}{i < step ? ", done" : ""}</span></span>
            </button>
          </li>
        ))}
      </ol>
      <p className="form-progress" aria-hidden>Step {step + 1} of {STEPS.length}</p>

      <div ref={status} tabIndex={-1} role="alert">
        {count > 0 && <p className="form-alert">{count === 1 ? "One answer needs" : `${count} answers need`} your attention{local ? "" : ". They are marked in the steps"}.</p>}
        {state.problem && <p className="form-alert">{state.problem}</p>}
      </div>

      <fieldset hidden={step !== 0}>
        <legend><h2 ref={step === 0 ? heading : undefined} tabIndex={-1}>Level and start date</h2></legend>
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

      <fieldset hidden={step !== 1}>
        <legend><h2 ref={step === 1 ? heading : undefined} tabIndex={-1}>The student</h2></legend>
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

      <fieldset hidden={step !== 2}>
        <legend><h2 ref={step === 2 ? heading : undefined} tabIndex={-1}>Parent or guardian</h2></legend>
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

      <fieldset hidden={step !== LAST} className="plain">
        <legend><h2 ref={step === LAST ? heading : undefined} tabIndex={-1}>Check and send</h2></legend>
        <div className="field-wide">
          <p className="form-note form-note-top">Look over the answers. Nothing is sent until you press Send application.</p>
          {snapshot && <Review data={snapshot} go={go} />}
        </div>
      </fieldset>

      <div className="trap" aria-hidden><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>

      <div className="field" hidden={step !== LAST}>
        <label className="consent">
          <input type="checkbox" value="yes" {...attrs("consent")} />
          <span>I am allowed to give these details, and I agree that the school may use them to handle this application.</span>
        </label>
        {error("consent")}
      </div>
      <div className="field" hidden={step !== LAST}>
        <label className="consent">
          <input type="checkbox" value="yes" {...attrs("feeConsent")} />
          <span>I understand that the registration fee is not refunded, even if the student does not join the school.</span>
        </label>
        {error("feeConsent")}
      </div>
      <div className="form-nav">
        {step > 0 && <button type="button" className="btn btn-big" onClick={() => go(step - 1)}>Back</button>}
        {step < LAST
          ? <button type="button" className="btn btn-primary btn-big" onClick={next}>Continue</button>
          : <button className="btn btn-primary btn-big" disabled={pending}>{pending ? "Sending…" : "Send application"}</button>}
      </div>
    </form>
  );
}
