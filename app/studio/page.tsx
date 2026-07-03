import type { Metadata } from "next";
import { StudioGate } from "./gate";

export const metadata: Metadata = {
  title: "Client Studio · Victor Citroën",
  robots: { index: false, follow: false },
};

export default function StudioPage() {
  return <StudioGate />;
}
