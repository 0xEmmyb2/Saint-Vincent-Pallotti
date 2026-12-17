"use server";

import { after } from "next/server";
import { contactTopics } from "@/content/school";
import { saveMessage, type Message } from "@/lib/applications";
import { emailOk, field, phoneOk } from "@/lib/form";
import { messageEmail, queueEmail, sendOutbox } from "@/lib/mail";

export type ContactState = { attempt: number; sent?: string; problem?: string; errors?: Partial<Record<keyof Message, string>>; values?: Message };

export async function sendMessage(prev: ContactState, form: FormData): Promise<ContactState> {
  const attempt = prev.attempt + 1;
  const m: Message = {
    name: field(form, "name"), phone: field(form, "phone", 30), email: field(form, "email"),
    topic: field(form, "topic"), message: field(form, "message", 2000),
  };
  const errors: ContactState["errors"] = {};
  if (!m.name) errors.name = "Enter your name.";
  if (!phoneOk(m.phone)) errors.phone = "Enter a phone number we can call, for example 078 000 0000.";
  if (m.email && !emailOk(m.email)) errors.email = "Check the email address.";
  if (!contactTopics.includes(m.topic)) errors.topic = "Choose what it is about.";
  if (!m.message) errors.message = "Write your message.";
  if (Object.keys(errors).length) return { attempt, errors, values: m };

  // Hidden field that only automated spam fills in.
  if (field(form, "website")) return { attempt, problem: "The message could not be sent. Please call or WhatsApp the school.", values: m };

  try {
    await saveMessage(m);
  } catch (e) {
    console.error("Saving message failed", e);
    return { attempt, problem: "We couldn't save your message, so nothing was sent. Please try again, or call the school.", values: m };
  }
  await queueEmail(messageEmail(m));
  after(sendOutbox);
  return { attempt, sent: m.name };
}
