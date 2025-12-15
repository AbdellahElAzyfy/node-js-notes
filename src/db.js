import fs from "node:fs/promises";
import path from "node:path";

const DB_PATH = path.join(".", "db.json");

export async function getDB() {
  const db = await fs.readFile(DB_PATH);
  return JSON.parse(db);
}

export async function saveDB(db) {
  await fs.writeFile(DB_PATH, JSON.stringify(db, null, 2));
  return db;
}

export async function insertDB(note) {
  const db = await getDB();
  db.notes.push(note);
  saveDB(db);
  return note;
}
