import { redirect } from "next/navigation";

// The "Two studios" hub was removed (2026-12-02, Victor's call).
// victorcitroen.com now goes straight to the consultancy site at /systems.
export default function Home() {
  redirect("/systems");
}
