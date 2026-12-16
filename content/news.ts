import { cacheLife } from "next/cache";
import { media, type Photo } from "@/content/school";

/* ---------- Announcements ----------
   Short notices. `date` is the day it is about. An item leaves the site
   after `until` (or after `date` if there is no `until`).               */
export type Announcement = { title: string; text: string; kind: "Dates" | "Admissions" | "Exams"; date: string; until?: string; href?: string; link?: string };

const announcements: Announcement[] = [
  { kind: "Dates", date: "2026-12-18", title: "Term 1 ends", text: "The first term closes on Friday 18 December, followed by a two-week holiday." },
  { kind: "Dates", date: "2027-01-04", until: "2027-01-08", title: "Term 2 begins", text: "Classes start again on Monday 4 January. The term runs to Friday 2 April." },
  { kind: "Admissions", date: "2027-01-04", until: "2027-01-15", title: "Register for Term 2 online", text: "Fill in the student registration form at home and bring the documents when you visit.", href: "/register", link: "Register a student" },
  { kind: "Dates", date: "2027-04-19", title: "Term 3 begins", text: "The last term of the year runs from Monday 19 April to Friday 2 July." },
  { kind: "Exams", date: "2027-07-06", until: "2027-07-08", title: "Primary Leaving Examination", text: "P6 pupils sit the national exam from 6 to 8 July." },
  { kind: "Exams", date: "2027-07-14", until: "2027-07-23", title: "Secondary national exams", text: "Written papers take place from 14 to 23 July." },
];

export async function getAnnouncements() {
  "use cache";
  cacheLife("hours");
  const today = new Date().toISOString().slice(0, 10);
  return announcements.filter((a) => (a.until ?? a.date) >= today).sort((a, b) => a.date.localeCompare(b.date));
}

/* ---------- Blog ----------
   Newest first. Each string in `body` is a paragraph; start it with "## " for a heading. */
export type Post = { slug: string; title: string; date: string; topic: string; summary: string; photo?: Photo; body: string[]; source?: { label: string; href: string } };

export const posts: Post[] = [
  {
    slug: "choosing-the-right-level",
    title: "Which level is right for your child?",
    date: "2026-12-16",
    topic: "Admissions",
    summary: "Seven routes, one school. A short guide to help families decide before they visit.",
    photo: media.kindergarten,
    body: [
      "Parents often arrive with one question: where would my child do best? The answer depends on age, on how the child learns and on what the family hopes for next.",
      "## Daycare and kindergarten",
      "Daycare looks after the youngest children with play, meals and rest. Kindergarten follows with Nursery 1 to 3, where children learn through play and get ready for Primary 1.",
      "## Primary and secondary",
      "Most children follow the national curriculum. Primary covers P1 to P6 and ends with the Primary Leaving Examination. Secondary starts at S1 and leads to the Ordinary Level exam at the end of S3.",
      "## Cambridge",
      "Cambridge suits families who may move abroad or who want an international route. Lessons are in English, so we talk with you about your child's reading and speaking before agreeing a stage.",
      "## Special needs",
      "If your child needs more time or a different approach, start with a conversation. We meet the family, assess the child and write an individual plan together.",
      "## TVET",
      "For young people who learn best with their hands, vocational training teaches a trade that can lead to a job or a small business.",
      "Still unsure? Choose the closest option on the registration form and add a note. Admissions will help you from there.",
    ],
  },
  {
    slug: "national-results-2023-24",
    title: "25th in Rwanda at Ordinary Level",
    date: "2024-12-01",
    topic: "Results",
    summary: "The national rankings for 2023/24 place our students near the top of the country and second in Kicukiro.",
    photo: media.mass,
    body: [
      "The National Examination and School Inspection Authority (NESA) has published its school rankings for the 2023/2024 national examinations.",
      "At Ordinary Level, Saint Vincent Pallotti Masaka is 25th in Rwanda and second in Kicukiro District. At primary level the school is 43rd in the country.",
      "## What the numbers mean to us",
      "A ranking is a moment to say thank you: to the students who did the work, to the teachers who stayed with them and to the parents who made study time possible at home.",
      "It also sets the standard for the classes that follow.",
    ],
    source: { label: "NESA school performance rankings 2023/2024", href: "https://www.nesa.gov.rw/fileadmin/user_upload/NESA/Ressources/Reports/School_Performance_Rankings_2023-2024_National_Examination_Results_1.pdf" },
  },
  {
    slug: "learning-a-trade",
    title: "Learning a trade at our vocational centre",
    date: "2024-02-13",
    topic: "TVET",
    summary: "Short, practical courses help young people find work or start something of their own.",
    photo: media.workshop,
    body: [
      "Finishing school does not always lead to a job. The vocational centre in Masaka, run by the Pallottine Sisters, was created to close that gap.",
      "With support from Fondation Amani, the project planned six-month courses in carpentry, welding, tailoring, hairdressing and car mechanics.",
      "## Skills and goals together",
      "Trainees practise in the workshop, and the plan also includes the Life Plan Academy, a programme that helps young people set goals and work towards them.",
      "The aim is simple: every trainee should leave able to earn a living from what they learned.",
    ],
    source: { label: "Fondation Amani, project description", href: "https://fondation-amani.ch/vocational-education-training-center-of-st-vincent-pallotti-in-masaka-rwanda/" },
  },
  {
    slug: "new-building-blessed",
    title: "A new building with room for 1,200 students",
    date: "2022-10-12",
    topic: "School life",
    summary: "Antoine Cardinal Kambanda blessed the new school building in a day of Mass, music and thanks.",
    photo: media.campus,
    body: [
      "On Wednesday 12 October 2022 the school celebrated the blessing and official opening of its new building.",
      "Antoine Cardinal Kambanda presided at Mass, joined by priests from Masaka parish and the Pallottine Fathers. Local authorities and a representative of the Ministry of Education also took part.",
      "## A day for the students",
      "Pupils shared their talents in front of their teachers, families and guests. With the new classrooms, the school can welcome up to 1,200 students.",
      "The Sisters thanked the benefactors whose support made the building possible.",
    ],
    source: { label: "Pallottine Missionary Sisters", href: "https://www.pallottinemissionaries.com/st-vincent-pallotti-school-can-accept-now-1200-students/" },
  },
];

const long = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
export const formatDate = (iso: string) => long.format(new Date(iso));
export const dayMonth = (iso: string) => {
  const d = new Date(iso);
  return { day: d.getUTCDate(), month: d.toLocaleString("en-GB", { month: "short", timeZone: "UTC" }), year: d.getUTCFullYear() };
};
