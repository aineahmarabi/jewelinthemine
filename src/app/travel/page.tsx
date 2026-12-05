import type { Metadata } from "next";
import CategoryPage from "@/components/CategoryPage";

export const metadata: Metadata = {
  title: "Travel",
  description: "Roads, places and the history nobody handed us in school.",
  alternates: { canonical: "/travel" },
  openGraph: { title: "Travel | Jewel in the Mines", description: "Roads, places and the history nobody handed us in school.", url: "/travel", images: [{ url: "/og-ruby.png", width: 512, height: 512 }] },
  twitter: { card: "summary", images: ["/og-ruby.png"] },
};

export const dynamic = "force-dynamic";

export default function Page() {
  return <CategoryPage name="Travel" />;
}
