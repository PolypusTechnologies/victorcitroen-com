import { redirect } from "next/navigation";
import { QR_LINKS } from "@/lib/qr-links";

// 307 keeps scans re-resolvable — printed codes can be repointed by editing
// QR_LINKS, and analytics see the UTM-tagged destination.
export async function GET(
  _req: Request,
  { params }: RouteContext<"/q/[slug]">
) {
  const { slug } = await params;
  redirect(QR_LINKS[slug] ?? "/?utm_source=qr&utm_medium=unknown");
}
