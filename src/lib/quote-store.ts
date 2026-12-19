import { promises as fs } from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import type { QuoteRecord } from "@/lib/quote-schema";

const DATA_DIR = path.join(process.cwd(), "data");
const QUOTES_FILE = path.join(DATA_DIR, "quotes.json");
export const UPLOADS_DIR = path.join(DATA_DIR, "uploads");

async function ensureDirs() {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.mkdir(UPLOADS_DIR, { recursive: true });
}

export function generateQuoteId(): string {
  const datePart = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  const rand = crypto.randomBytes(2).toString("hex").toUpperCase();
  return `SHQ-${datePart}-${rand}`;
}

export function sanitizeFilename(name: string): string {
  const ext = path.extname(name).toLowerCase();
  const base = path
    .basename(name, ext)
    .replace(/[^a-zA-Z0-9\u0600-\u06FF_-]/g, "_")
    .slice(0, 48);
  return `${base || "file"}${ext}`;
}

export async function readAllQuotes(): Promise<QuoteRecord[]> {
  try {
    const raw = await fs.readFile(QUOTES_FILE, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as QuoteRecord[]) : [];
  } catch (err: unknown) {
    if (
      err &&
      typeof err === "object" &&
      "code" in err &&
      err.code === "ENOENT"
    ) {
      return [];
    }
    throw err;
  }
}

export async function saveQuote(record: QuoteRecord): Promise<void> {
  await ensureDirs();
  const existing = await readAllQuotes();
  existing.unshift(record);
  await fs.writeFile(QUOTES_FILE, JSON.stringify(existing, null, 2), "utf8");
}

export async function saveAttachmentFile(
  storedName: string,
  buffer: Buffer
): Promise<void> {
  await ensureDirs();
  const safePath = path.join(UPLOADS_DIR, path.basename(storedName));
  await fs.writeFile(safePath, buffer);
}
