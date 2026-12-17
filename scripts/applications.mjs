// Lists what the website has received and saves it for Excel.
// npm run applications -> data/applications.csv    npm run messages -> data/messages.csv
// With DATABASE_URL set (the Neon database the live site uses) it reads from there,
// otherwise from data/applications.db on this computer.
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { neon } from "@neondatabase/serverless";

const table = process.argv[2] === "messages" ? "messages" : "applications";
const url = process.env.DATABASE_URL;
let rows = [];
if (url) {
  const sql = neon(url);
  const [{ found }] = await sql.query("SELECT to_regclass($1) IS NOT NULL AS found", [table]);
  if (found) rows = await sql.query(`SELECT * FROM ${table} ORDER BY received_at DESC`);
} else if (existsSync("data/applications.db")) {
  const { DatabaseSync } = await import("node:sqlite");
  const db = new DatabaseSync("data/applications.db");
  if (db.prepare("SELECT 1 FROM sqlite_master WHERE type = 'table' AND name = ?").get(table)) {
    rows = db.prepare(`SELECT * FROM ${table} ORDER BY received_at DESC`).all();
  }
}
console.log(url ? "Reading the online database." : "Reading data/applications.db on this computer.");
if (!rows.length) {
  console.log(`No ${table} yet.`);
  process.exit();
}
// A leading ' stops Excel from running text that looks like a formula.
const cell = (v) => `"${String(v).replace(/^[=+\-@\t\r]/, "'$&").replace(/"/g, '""')}"`;
const csv = [Object.keys(rows[0]), ...rows.map((r) => Object.values(r))].map((r) => r.map(cell).join(",")).join("\r\n");
mkdirSync("data", { recursive: true });
writeFileSync(`data/${table}.csv`, "﻿" + csv);
console.table(rows.map((r) => (table === "messages"
  ? { received: r.received_at.slice(0, 10), name: r.name, phone: r.phone, topic: r.topic }
  : { reference: r.reference, student: `${r.first_name} ${r.last_name}`, level: r.level, entry: r.entry, parent: r.parent_name, phone: r.phone })));
console.log(`${rows.length} in total. Saved to data/${table}.csv`);
