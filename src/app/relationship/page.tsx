import type { Metadata } from "next";
import CategoryPage from "@/components/CategoryPage";

export const metadata: Metadata = {
  title: "Relationship",
  description: "Family, friendship and love: the people who shape us.",
  alternates: { canonical: "/relationship" },
  openGraph: { title: "Relationship | Jewel in the Mines", description: "Family, friendship and love: the people who shape us.", url: "/relationship", images: [{ url: "/og-ruby.png", width: 512, height: 512 }] },
  twitter: { card: "summary", images: ["/og-ruby.png"] },
};

export const dynamic = "force-dynamic";

export default function Page() {
  return <CategoryPage name="Relationship" />;
}
