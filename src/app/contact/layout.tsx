import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description: "Write to Imelda Nasubo at Jewel in the Mines.",
  alternates: { canonical: "/contact" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
