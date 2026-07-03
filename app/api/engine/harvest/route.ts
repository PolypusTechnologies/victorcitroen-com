import { forwardEngine, engineHeaders } from "../_engine";

// POST /api/engine/harvest  { queries[], category?, location?, deep? }
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const b = (body ?? {}) as Record<string, unknown>;
  const queries = Array.isArray(b.queries)
    ? (b.queries as unknown[]).map(String).map((s) => s.trim()).filter(Boolean)
    : [];

  if (queries.length === 0) {
    return Response.json(
      { error: "Provide at least one query." },
      { status: 400 }
    );
  }

  const payload: Record<string, unknown> = { queries };
  if (typeof b.category === "string" && b.category) payload.category = b.category;
  if (typeof b.location === "string" && b.location) payload.location = b.location;
  if (typeof b.deep === "boolean") payload.deep = b.deep;

  return forwardEngine("/api/harvest", {
    method: "POST",
    headers: engineHeaders({ "Content-Type": "application/json" }),
    body: JSON.stringify(payload),
  });
}
