import type { Metadata } from "next";
import Home from "@/components/home/Home";
import { tenants } from "@/content/profile";

// Main page: Senior Fullstack Engineer. Other roles: /lead, /frontend.
export const metadata: Metadata = {
  title: "Nguyen Tuan Thanh, Senior Fullstack Engineer",
  description: tenants.fullstack.summary,
  alternates: { canonical: "/" },
};

export default function Page() {
  return <Home tenant="fullstack" />;
}
