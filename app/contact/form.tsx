"use client";

import Link from "next/link";
import { useActionState, useEffect, useRef } from "react";
import { Select } from "@/components/select";
import { contactTopics } from "@/content/school";
import { sendMessage, type ContactState } from "./actions";

type Name = keyof NonNullable<ContactState["errors"]>;
const topics = contactTopics.map((t) => ({ value: t, label: t }));

export function ContactForm() {
  const [state, action, pending] = useActionState<ContactState, FormData>(sendMessage, { attempt: 0 });
  const status = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (state.attempt) status.current?.focus();
  }, [state.attempt]);

  if (state.sent) {
    return (
      <div className="done" ref={status} tabIndex={-1} role="status">
        <svg viewBox="0 0 48 48" aria-hidden><circle cx="24" cy="24" r="23" /><path d="M14 25l7 7 14-15" /></svg>
        <h2>Thank you, {state.sent}</h2>
        <p>Your message is saved for the school, with the phone number or email to answer you on.</p>
        <Link href="/" className="btn">Back to the home page</Link>
      </div>
    );
  }

  const v = state.values;
  const err = state.errors ?? {};
  const attrs = (name: Name) => ({
    id: name, name,
    "aria-invalid": err[name] ? (true as const) : undefined,
    "aria-describedby": err[name] ? `${name}-error` : undefined,
  });
  const error = (name: Name) => err[name] && <p className="field-error" id={`${name}-error`}>{err[name]}</p>;

  return (
    <form action={action} noValidate className="form" key={state.attempt}>
      <div ref={status} tabIndex={-1} role="alert">
        {Object.keys(err).length > 0 && <p className="form-alert">Please check the answers marked below.</p>}
        {state.problem && <p className="form-alert">{state.problem}</p>}
      </div>
      <fieldset className="plain">
        <legend>Send a message</legend>
        <div className="field"><label htmlFor="name">Your name</label><input {...attrs("name")} defaultValue={v?.name} autoComplete="name" />{error("name")}</div>
        <div className="field"><label htmlFor="topic">What is it about?</label><Select {...attrs("topic")} defaultValue={v?.topic} options={topics} />{error("topic")}</div>
        <div className="field"><label htmlFor="phone">Phone</label><input type="tel" {...attrs("phone")} defaultValue={v?.phone} autoComplete="tel" />{error("phone")}</div>
        <div className="field"><label htmlFor="email">Email <small>Optional</small></label><input type="email" {...attrs("email")} defaultValue={v?.email} autoComplete="email" />{error("email")}</div>
        <div className="field field-wide"><label htmlFor="message">Message</label><textarea rows={6} maxLength={2000} {...attrs("message")} defaultValue={v?.message} />{error("message")}</div>
      </fieldset>
      <div className="trap" aria-hidden><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <button className="btn btn-primary btn-big" disabled={pending}>{pending ? "Sending…" : "Send message"}</button>
      <p className="form-note">These details are only for answering your message.</p>
    </form>
  );
}
