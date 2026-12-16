import { randomInt } from "node:crypto";
import { mkdirSync } from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";

/**
 * Applications are stored in data/applications.db on the computer that runs the
 * site. Read them with `npm run applications`. Hosts with no permanent disk
 * (Vercel, for example) need a hosted database here instead.
 */
export type Application = {
  level: string; entry: string; start: string;
  firstName: string; lastName: string; birthDate: string; gender: string;
  previousSchool: string; needs: string;
  parentName: string; relation: string; phone: string; email: string; message: string;
};

export type Message = { name: string; phone: string; email: string; topic: string; message: string };

let db: DatabaseSync | undefined;

export function database() {
  if (db) return db;
  const dir = path.join(/* turbopackIgnore: true */ process.cwd(), "data");
  mkdirSync(dir, { recursive: true });
  db = new DatabaseSync(path.join(dir, "applications.db"));
  db.exec(`CREATE TABLE IF NOT EXISTS applications (
    reference TEXT PRIMARY KEY, received_at TEXT NOT NULL,
    level TEXT NOT NULL, entry TEXT NOT NULL, start TEXT NOT NULL,
    first_name TEXT NOT NULL, last_name TEXT NOT NULL, birth_date TEXT NOT NULL, gender TEXT NOT NULL,
    previous_school TEXT NOT NULL, needs TEXT NOT NULL,
    parent_name TEXT NOT NULL, relation TEXT NOT NULL, phone TEXT NOT NULL, email TEXT NOT NULL, message TEXT NOT NULL
  )`);
  db.exec(`CREATE TABLE IF NOT EXISTS messages (
    received_at TEXT NOT NULL, name TEXT NOT NULL, phone TEXT NOT NULL, email TEXT NOT NULL, topic TEXT NOT NULL, message TEXT NOT NULL
  )`);
  // Emails not sent yet. See lib/mail.ts.
  db.exec(`CREATE TABLE IF NOT EXISTS outbox (
    id INTEGER PRIMARY KEY, subject TEXT NOT NULL, text TEXT NOT NULL, html TEXT NOT NULL, reply_to TEXT NOT NULL
  )`);
  return db;
}

const ALPHABET = "23456789ABCDEFGHJKMNPQRSTUVWXYZ";

export function saveApplication(a: Application) {
  const code = Array.from({ length: 6 }, () => ALPHABET[randomInt(ALPHABET.length)]).join("");
  const reference = `SVP-${code}`;
  database()
    .prepare("INSERT INTO applications VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)")
    .run(reference, new Date().toISOString(), a.level, a.entry, a.start, a.firstName, a.lastName, a.birthDate, a.gender, a.previousSchool, a.needs, a.parentName, a.relation, a.phone, a.email, a.message);
  return reference;
}

export function saveMessage(m: Message) {
  database().prepare("INSERT INTO messages VALUES (?,?,?,?,?,?)").run(new Date().toISOString(), m.name, m.phone, m.email, m.topic, m.message);
}
