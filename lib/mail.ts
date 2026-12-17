import nodemailer from "nodemailer";
import { levels, school } from "@/content/school";
import { database, type Application, type Message } from "@/lib/applications";

/**
 * Every contact message and registration is emailed to MAIL_TO, through the
 * Gmail account in MAIL_USER and MAIL_PASS (see .env.local and the README).
 * Emails wait in the outbox table until Gmail accepts them, so none are lost.
 */
type Row = [label: string, value: string];
type Email = { subject: string; title: string; rows: Row[]; phone: string; replyTo: string };

const escape = (v: string) => v.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const line = (v: string) => v.replace(/\s+/g, " ").trim();

/** 0788 471 735 becomes 250788471735. Foreign numbers keep their own country code. */
function international(phone: string) {
  const digits = phone.replace(/\D/g, "").replace(/^00/, "");
  if (/^0\d{9}$/.test(digits)) return `250${digits.slice(1)}`;
  return /^7\d{8}$/.test(digits) ? `250${digits}` : digits;
}

function html({ title, rows, phone }: Email) {
  const number = international(phone);
  const button = (href: string, label: string, color: string) =>
    `<a href="${href}" style="display:inline-block;margin:0 8px 8px 0;padding:11px 20px;border-radius:8px;background:${color};color:#ffffff;font-weight:600;text-decoration:none">${label}</a>`;
  return `<div style="background:#f2f5f9;padding:24px 12px;font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.5;color:#141b26">
<div style="max-width:600px;margin:0 auto;background:#ffffff;border:1px solid #dfe4ec;border-radius:12px;overflow:hidden">
<div style="background:#2f3a86;color:#ffffff;padding:16px 24px;font-weight:600">${escape(school.name)}, Masaka</div>
<div style="padding:24px">
<h1 style="margin:0 0 16px;font-size:21px;line-height:1.3">${escape(title)}</h1>
<table role="presentation" style="width:100%;border-collapse:collapse">${rows
    .map(([k, v]) => `<tr><td style="width:150px;padding:9px 12px 9px 0;border-top:1px solid #dfe4ec;color:#556074;vertical-align:top">${escape(k)}</td><td style="padding:9px 0;border-top:1px solid #dfe4ec;vertical-align:top">${escape(v).replace(/\r?\n/g, "<br>")}</td></tr>`)
    .join("")}</table>
<div style="margin-top:22px">${button(`tel:+${number}`, "Call", "#1a5fd0")}${button(`https://wa.me/${number}`, "WhatsApp", "#128c4b")}</div>
</div></div></div>`;
}

const received = () =>
  new Date().toLocaleString("en-GB", { timeZone: "Africa/Kigali", dateStyle: "full", timeStyle: "short" });

export const messageEmail = (m: Message): Email => ({
  subject: `Website message: ${line(m.topic)}, from ${line(m.name)}`,
  title: `${line(m.name)} sent a message`,
  phone: m.phone,
  replyTo: m.email,
  rows: [["About", m.topic], ["Message", m.message], ["Name", m.name], ["Phone", m.phone], ["Email", m.email || "Not given"], ["Received", received()]],
});

export const applicationEmail = (a: Application, reference: string): Email => ({
  subject: `New registration ${reference}: ${line(a.firstName)} ${line(a.lastName)}`,
  title: `New registration for ${line(a.firstName)} ${line(a.lastName)}`,
  phone: a.phone,
  replyTo: a.email,
  rows: [
    ["Reference", reference],
    ["Level", levels.find((l) => l.slug === a.level)?.name ?? a.level],
    ["Class or course", a.entry],
    ["Starting", a.start],
    ["Student", `${a.firstName} ${a.lastName}`],
    ["Date of birth", a.birthDate.split("-").reverse().join("/")],
    ["Girl or boy", a.gender],
    ["Last school", a.previousSchool || "Not given"],
    ["Support needed", a.needs || "Not given"],
    ["Parent or guardian", `${a.parentName} (${a.relation})`],
    ["Phone", a.phone],
    ["Email", a.email || "Not given"],
    ["Questions", a.message || "None"],
    ["Registration fee", "The parent confirmed they understand it is not refunded"],
    ["Received", received()],
  ],
});

/** Puts an email in the outbox. Never throws: the form itself is already saved. */
export async function queueEmail(email: Email) {
  try {
    const text = `${email.title}\n\n${email.rows.map(([k, v]) => `${k}: ${v}`).join("\n")}`;
    const run = await database();
    await run("INSERT INTO outbox (subject, text, html, reply_to) VALUES ($1,$2,$3,$4)", [email.subject, text, html(email), email.replyTo]);
  } catch (e) {
    console.error("Queueing email failed", e);
  }
}

// Shared by the whole server, so two parts of the site never send the same email twice.
const shared = globalThis as typeof globalThis & { svpSending?: Promise<void> };

/** Sends everything waiting in the outbox. Whatever fails stays there for the next try. */
export function sendOutbox() {
  shared.svpSending ??= deliver()
    .catch((e) => console.error("Sending email failed. It stays in the outbox and will be tried again.", e instanceof Error ? e.message : e))
    .finally(() => { shared.svpSending = undefined; });
  return shared.svpSending;
}

async function deliver() {
  const { MAIL_USER: user, MAIL_PASS: pass, MAIL_TO: to } = process.env;
  const run = await database();
  const next = async () => (await run("SELECT id, subject, text, html, reply_to FROM outbox ORDER BY id LIMIT 1"))[0];
  let row = await next();
  if (!row) return;
  if (!user || !pass || !to) {
    console.warn("Emails are waiting: set MAIL_USER, MAIL_PASS and MAIL_TO (in .env.local, or in Vercel's Environment Variables).");
    return;
  }
  const port = Number(process.env.MAIL_PORT || 465);
  const transport = nodemailer.createTransport({
    host: process.env.MAIL_HOST || "smtp.gmail.com", port, secure: port === 465,
    auth: { user, pass: pass.replace(/\s/g, "") },
    connectionTimeout: 15_000, greetingTimeout: 15_000, socketTimeout: 30_000,
  });
  while (row) {
    await transport.sendMail({
      from: { name: `${school.name} website`, address: user },
      to,
      subject: String(row.subject), text: String(row.text), html: String(row.html),
      ...(row.reply_to ? { replyTo: String(row.reply_to) } : {}),
    });
    await run("DELETE FROM outbox WHERE id = $1", [row.id]);
    row = await next();
  }
}
