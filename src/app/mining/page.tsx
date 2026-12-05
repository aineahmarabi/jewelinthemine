import type { Metadata } from "next";
import CategoryPage from "@/components/CategoryPage";

export const metadata: Metadata = {
  title: "Mining",
  description: "Notes, stories and adventure from the Bundus",
  alternates: { canonical: "/mining" },
  openGraph: { title: "Mining | Jewel in the Mines", description: "Notes, stories and adventure from the Bundus", url: "/mining", images: [{ url: "/og-ruby.png", width: 512, height: 512 }] },
  twitter: { card: "summary", images: ["/og-ruby.png"] },
};

export const dynamic = "force-dynamic";

export default function Page() {
  return <CategoryPage name="Mining" />;
}
