import type { Metadata } from "next";
import CategoryPage from "@/components/CategoryPage";

export const metadata: Metadata = {
  title: "Mentorship",
  description: "Lessons passed hand to hand: what I was taught and what I try to pass on.",
  alternates: { canonical: "/mentorship" },
  openGraph: { title: "Mentorship | Jewel in the Mines", description: "Lessons passed hand to hand: what I was taught and what I try to pass on.", url: "/mentorship", images: [{ url: "/og-ruby.png", width: 512, height: 512 }] },
  twitter: { card: "summary", images: ["/og-ruby.png"] },
};

export const dynamic = "force-dynamic";

export default function Page() {
  return <CategoryPage name="Mentorship" />;
}
