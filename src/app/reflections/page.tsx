import type { Metadata } from "next";
import CategoryPage from "@/components/CategoryPage";

export const metadata: Metadata = {
  title: "Reflections",
  description: "Quiet pages written to make sense of a season.",
  alternates: { canonical: "/reflections" },
  openGraph: { title: "Reflections | Jewel in the Mines", description: "Quiet pages written to make sense of a season.", url: "/reflections", images: [{ url: "/og-ruby.png", width: 512, height: 512 }] },
  twitter: { card: "summary", images: ["/og-ruby.png"] },
};

export const dynamic = "force-dynamic";

export default function Page() {
  return <CategoryPage name="Reflections" />;
}
