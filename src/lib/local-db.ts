import { promises as fs } from "fs";
import path from "path";

const DATA_DIR = path.join(process.cwd(), "data");
const STUDENTS_FILE = path.join(DATA_DIR, "students.json");

export type Note = { id: number; content: string; author: string; time: string };
export type Communication = {
  id: number;
  type: "email" | "call" | "meeting" | "sms";
  direction: "outbound" | "inbound" | "scheduled" | "completed";
  subject: string;
  content: string;
  time: string;
  status: string;
};

export type StudentData = {
  notes: Note[];
  communications: Communication[];
};

export type StudentsDB = Record<string, StudentData>;

async function ensureFile() {
  await fs.mkdir(DATA_DIR, { recursive: true });
  try {
    await fs.access(STUDENTS_FILE);
  } catch {
    const initial: StudentsDB = {};
    await fs.writeFile(STUDENTS_FILE, JSON.stringify(initial, null, 2), "utf-8");
  }
}

export async function readDB(): Promise<StudentsDB> {
  await ensureFile();
  const raw = await fs.readFile(STUDENTS_FILE, "utf-8");
  return JSON.parse(raw || "{}");
}

export async function writeDB(db: StudentsDB) {
  await ensureFile();
  await fs.writeFile(STUDENTS_FILE, JSON.stringify(db, null, 2), "utf-8");
}

export async function getStudentData(id: string): Promise<StudentData> {
  const db = await readDB();
  if (!db[id]) {
    db[id] = { notes: [], communications: [] };
    await writeDB(db);
  }
  return db[id];
}

export async function setStudentData(id: string, data: StudentData) {
  const db = await readDB();
  db[id] = data;
  await writeDB(db);
}
