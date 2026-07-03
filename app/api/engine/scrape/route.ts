import { forwardEngine, engineHeaders } from "../_engine";

// GET /api/engine/scrape?url=...
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const url = searchParams.get("url");
  if (!url) {
    return Response.json({ error: "Missing ?url= parameter." }, { status: 400 });
  }
  return forwardEngine(`/api/scrape?url=${encodeURIComponent(url)}`, {
    method: "GET",
    headers: engineHeaders(),
  });
}
