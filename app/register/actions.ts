"use server";

import { after } from "next/server";
import { entryPoints, startTerms } from "@/content/school";
import { saveApplication, type Application } from "@/lib/applications";
import { dateOk, emailOk, field as text, phoneOk } from "@/lib/form";
import { applicationEmail, queueEmail, sendOutbox } from "@/lib/mail";

export type RegisterState = {
  attempt: number;
  reference?: string;
  student?: string;
  problem?: string;
  errors?: Partial<Record<keyof Application | "consent" | "feeConsent", string>>;
  values?: Application;
};

export async function register(prev: RegisterState, form: FormData): Promise<RegisterState> {
  const attempt = prev.attempt + 1;
  const a: Application = {
    level: text(form, "level"), entry: text(form, "entry"), start: text(form, "start"),
    firstName: text(form, "firstName"), lastName: text(form, "lastName"),
    birthDate: text(form, "birthDate", 10), gender: text(form, "gender", 10),
    previousSchool: text(form, "previousSchool"), needs: text(form, "needs", 1000),
    parentName: text(form, "parentName"), relation: text(form, "relation", 40),
    phone: text(form, "phone", 30), email: text(form, "email"), message: text(form, "message", 1000),
  };

  const errors: RegisterState["errors"] = {};
  const classes = Object.hasOwn(entryPoints, a.level) ? entryPoints[a.level] : undefined;
  if (!classes) errors.level = "Choose a level.";
  else if (!classes.includes(a.entry)) errors.entry = "Choose a class or course.";
  if (!startTerms.includes(a.start)) errors.start = "Choose when the student would start.";
  if (!a.firstName) errors.firstName = "Enter the student's first name.";
  if (!a.lastName) errors.lastName = "Enter the student's last name.";
  const born = dateOk(a.birthDate) ? Date.parse(a.birthDate) : NaN;
  const age = (Date.now() - born) / 31_557_600_000;
  if (!(age > (a.level === "daycare" ? 0 : 2) && age < 60)) errors.birthDate = "Check the day, month and year of birth.";
  if (!["Girl", "Boy"].includes(a.gender)) errors.gender = "Choose one.";
  if (!a.parentName) errors.parentName = "Enter the parent or guardian's name.";
  if (!["Mother", "Father", "Guardian", "Self"].includes(a.relation)) errors.relation = "Choose one.";
  if (!phoneOk(a.phone)) errors.phone = "Enter a phone number we can call, for example 078 000 0000.";
  if (a.email && !emailOk(a.email)) errors.email = "Check the email address.";
  if (form.get("consent") !== "yes") errors.consent = "Please agree so we can handle the application.";
  if (form.get("feeConsent") !== "yes") errors.feeConsent = "Please confirm that you understand this.";
  if (Object.keys(errors).length) return { attempt, errors, values: a };

  // Hidden field that only automated spam fills in.
  if (text(form, "website")) return { attempt, problem: "The form could not be sent. Please contact the school.", values: a };

  let reference: string;
  try {
    reference = await saveApplication(a);
  } catch (e) {
    console.error("Saving application failed", e);
    return { attempt, problem: "We couldn't save the application. Nothing was sent. Please try again, or call the school.", values: a };
  }
  await queueEmail(applicationEmail(a, reference));
  after(sendOutbox);
  return { attempt, reference, student: a.firstName };
}
