import fs from "fs/promises";
import path from "path";
import { ResultPayload } from "./scoring";

// NOTE: This is a dev-friendly file-based store so the app runs immediately
// with `npm run dev`. It writes one JSON file per assessment under
// /data/assessments. On serverless hosts (Vercel, etc.) the filesystem is
// ephemeral, so before deploying to production, swap this module for a real
// database call (Postgres via Prisma/Supabase, DynamoDB, etc.) — every other
// part of the app only calls getAssessment()/saveAssessment(), so the swap
// is isolated to this one file.

// const DATA_DIR = path.join(process.cwd(), "data", "assessments"); 
const DATA_DIR = "/tmp/data/assessments";
async function ensureDir() {
  await fs.mkdir(DATA_DIR, { recursive: true });
}

export async function saveAssessment(payload: ResultPayload): Promise<void> {
  await ensureDir();
  const filePath = path.join(DATA_DIR, `${payload.assessment_id}.json`);
  await fs.writeFile(filePath, JSON.stringify(payload, null, 2), "utf-8");
}

export async function getAssessment(id: string): Promise<ResultPayload | null> {
  try {
    const filePath = path.join(DATA_DIR, `${id}.json`);
    const raw = await fs.readFile(filePath, "utf-8");
    return JSON.parse(raw) as ResultPayload;
  } catch {
    return null;
  }
}

export async function markViewed(id: string): Promise<void> {
  const payload = await getAssessment(id);
  if (!payload) return;
  const updated = { ...payload, results_viewed_at: new Date().toISOString() };
  await ensureDir();
  await fs.writeFile(
    path.join(DATA_DIR, `${id}.json`),
    JSON.stringify(updated, null, 2),
    "utf-8"
  );
}
