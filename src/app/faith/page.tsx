import type { Metadata } from "next";
import CategoryPage from "@/components/CategoryPage";

export const metadata: Metadata = {
  title: "Faith",
  description: "Where belief meets ordinary days: gratitude, God's sovereignty, grace and mercy",
  alternates: { canonical: "/faith" },
  openGraph: { title: "Faith | Jewel in the Mines", description: "Where belief meets ordinary days: gratitude, God's sovereignty, grace and mercy", url: "/faith", images: [{ url: "/og-ruby.png", width: 512, height: 512 }] },
  twitter: { card: "summary", images: ["/og-ruby.png"] },
};

export const dynamic = "force-dynamic";

export default function Page() {
  return <CategoryPage name="Faith" />;
}
