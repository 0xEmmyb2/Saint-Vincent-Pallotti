// Lists what the website has received and saves it for Excel.
// npm run applications -> data/applications.csv    npm run messages -> data/messages.csv
import { existsSync, writeFileSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";

const table = process.argv[2] === "messages" ? "messages" : "applications";
const db = existsSync("data/applications.db") && new DatabaseSync("data/applications.db");
const found = db && db.prepare("SELECT 1 FROM sqlite_master WHERE type = 'table' AND name = ?").get(table);
const rows = found ? db.prepare(`SELECT * FROM ${table} ORDER BY received_at DESC`).all() : [];
if (!rows.length) {
  console.log(`No ${table} yet.`);
  process.exit();
}
// A leading ' stops Excel from running text that looks like a formula.
const cell = (v) => `"${String(v).replace(/^[=+\-@\t\r]/, "'$&").replace(/"/g, '""')}"`;
const csv = [Object.keys(rows[0]), ...rows.map((r) => Object.values(r))].map((r) => r.map(cell).join(",")).join("\r\n");
writeFileSync(`data/${table}.csv`, "﻿" + csv);
console.table(rows.map((r) => (table === "messages"
  ? { received: r.received_at.slice(0, 10), name: r.name, phone: r.phone, topic: r.topic }
  : { reference: r.reference, student: `${r.first_name} ${r.last_name}`, level: r.level, entry: r.entry, parent: r.parent_name, phone: r.phone })));
console.log(`${rows.length} in total. Saved to data/${table}.csv`);
