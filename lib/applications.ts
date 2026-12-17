import { randomInt } from "node:crypto";
import { mkdirSync } from "node:fs";
import path from "node:path";
import { neon } from "@neondatabase/serverless";

/**
 * Where applications, messages and waiting emails are kept.
 * - Online (Vercel): the Neon database in DATABASE_URL, which Vercel sets for us.
 * - On a computer without DATABASE_URL: data/applications.db, a local file.
 * Read them with `npm run applications` and `npm run messages`.
 */
export type Application = {
  level: string; entry: string; start: string;
  firstName: string; lastName: string; birthDate: string; gender: string;
  previousSchool: string; needs: string;
  parentName: string; relation: string; phone: string; email: string; message: string;
};

export type Message = { name: string; phone: string; email: string; topic: string; message: string };

type Row = Record<string, unknown>;
/** Runs one SQL statement. Write parameters as $1, $2, ... */
type Run = (sql: string, params?: unknown[]) => Promise<Row[]>;

const TABLES = (id: string) => [
  `CREATE TABLE IF NOT EXISTS applications (
    reference TEXT PRIMARY KEY, received_at TEXT NOT NULL,
    level TEXT NOT NULL, entry TEXT NOT NULL, start TEXT NOT NULL,
    first_name TEXT NOT NULL, last_name TEXT NOT NULL, birth_date TEXT NOT NULL, gender TEXT NOT NULL,
    previous_school TEXT NOT NULL, needs TEXT NOT NULL,
    parent_name TEXT NOT NULL, relation TEXT NOT NULL, phone TEXT NOT NULL, email TEXT NOT NULL, message TEXT NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS messages (
    received_at TEXT NOT NULL, name TEXT NOT NULL, phone TEXT NOT NULL, email TEXT NOT NULL, topic TEXT NOT NULL, message TEXT NOT NULL
  )`,
  // Emails not sent yet. See lib/mail.ts.
  `CREATE TABLE IF NOT EXISTS outbox (
    id ${id}, subject TEXT NOT NULL, text TEXT NOT NULL, html TEXT NOT NULL, reply_to TEXT NOT NULL
  )`,
];

async function online(url: string): Promise<Run> {
  const sql = neon(url);
  const run: Run = async (text, params = []) => (await sql.query(text, params)) as Row[];
  for (const t of TABLES("BIGSERIAL PRIMARY KEY")) await run(t);
  return run;
}

async function local(): Promise<Run> {
  const { DatabaseSync } = await import("node:sqlite");
  const dir = path.join(/* turbopackIgnore: true */ process.cwd(), "data");
  mkdirSync(dir, { recursive: true });
  const db = new DatabaseSync(path.join(dir, "applications.db"));
  for (const t of TABLES("INTEGER PRIMARY KEY")) db.exec(t);
  // SQLite numbers its parameters ?1, ?2 rather than $1, $2.
  return async (text, params = []) => db.prepare(text.replace(/\$(\d+)/g, "?$1")).all(...(params as string[])) as Row[];
}

let ready: Promise<Run> | undefined;

/** The database, opened once and shared. If opening fails, the next call tries again. */
export function database(): Promise<Run> {
  const url = process.env.DATABASE_URL;
  ready ??= (url ? online(url) : local()).catch((e) => {
    ready = undefined;
    throw e;
  });
  return ready;
}

const ALPHABET = "23456789ABCDEFGHJKMNPQRSTUVWXYZ";

export async function saveApplication(a: Application) {
  const code = Array.from({ length: 6 }, () => ALPHABET[randomInt(ALPHABET.length)]).join("");
  const reference = `SVP-${code}`;
  const run = await database();
  await run(
    "INSERT INTO applications VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16)",
    [reference, new Date().toISOString(), a.level, a.entry, a.start, a.firstName, a.lastName, a.birthDate, a.gender, a.previousSchool, a.needs, a.parentName, a.relation, a.phone, a.email, a.message],
  );
  return reference;
}

export async function saveMessage(m: Message) {
  const run = await database();
  await run("INSERT INTO messages VALUES ($1,$2,$3,$4,$5,$6)", [new Date().toISOString(), m.name, m.phone, m.email, m.topic, m.message]);
}
