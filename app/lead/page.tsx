import type { Metadata } from "next";
import Home from "@/components/home/Home";
import { tenants } from "@/content/profile";

export const metadata: Metadata = {
  title: "Nguyen Tuan Thanh, Frontend Lead",
  description: tenants.lead.summary,
  alternates: { canonical: "/lead" },
};

export default function Page() {
  return <Home tenant="lead" />;
}
