import { forwardEngine, engineHeaders } from "../_engine";

// GET /api/engine/people?domain=...
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const domain = searchParams.get("domain");
  if (!domain) {
    return Response.json(
      { error: "Missing ?domain= parameter." },
      { status: 400 }
    );
  }
  return forwardEngine(`/api/people?domain=${encodeURIComponent(domain)}`, {
    method: "GET",
    headers: engineHeaders(),
  });
}
