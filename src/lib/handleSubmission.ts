import { NextResponse } from "next/server";
import type { ZodType } from "zod";
import { connectDb, isDbConfigured } from "./mongodb";

const hits = new Map<string, { n: number; t: number }>();
const WINDOW = 60_000;
const MAX = 5;

function limited(ip: string) {
  const now = Date.now();
  const h = hits.get(ip);
  if (!h || now - h.t > WINDOW) {
    hits.set(ip, { n: 1, t: now });
    return false;
  }
  h.n += 1;
  return h.n > MAX;
}

export async function handleSubmission<T extends object>(
  req: Request,
  schema: ZodType<T>,
  save: (data: T) => Promise<unknown>,
) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (limited(ip)) return NextResponse.json({ error: "Too many requests. Try again shortly." }, { status: 429 });

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
  const parsed = schema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Please check the form fields." }, { status: 400 });

  if ((parsed.data as { website?: string }).website) return NextResponse.json({ ok: true }); // bot

  if (!isDbConfigured()) {
    return NextResponse.json(
      { error: "Online submission is not available yet. Please call the hospital." },
      { status: 503 },
    );
  }
  try {
    await connectDb();
    await save(parsed.data);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Could not save your request. Please call the hospital." }, { status: 500 });
  }
}
