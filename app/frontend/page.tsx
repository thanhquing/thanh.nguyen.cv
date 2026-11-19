import type { Metadata } from "next";
import Home from "@/components/home/Home";
import { tenants } from "@/content/profile";

export const metadata: Metadata = {
  title: "Nguyen Tuan Thanh, Senior Frontend Engineer",
  description: tenants.frontend.summary,
  alternates: { canonical: "/frontend" },
};

export default function Page() {
  return <Home tenant="frontend" />;
}
