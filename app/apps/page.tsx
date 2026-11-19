import type { Metadata } from "next";
import { StoreHome } from "@/components/store/Store";

export const metadata: Metadata = {
  title: "Apps by Nguyen Tuan Thanh",
  description: "Small Mac apps that do one job well: JobRadar and DualMouse.",
  alternates: { canonical: "/apps" },
};

export default function Page() {
  return <StoreHome />;
}
