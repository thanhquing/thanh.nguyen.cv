import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AppDetail } from "@/components/store/Store";
import { appBySlug, apps } from "@/content/apps";

export const dynamicParams = false;

export function generateStaticParams() {
  return apps.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/apps/[slug]">): Promise<Metadata> {
  const app = appBySlug((await params).slug);
  if (!app) return {};
  return {
    title: `${app.name} for Mac, by Nguyen Tuan Thanh`,
    description: `${app.subtitle}. ${app.description[0]}`,
    alternates: { canonical: `/apps/${app.slug}` },
    openGraph: { images: [app.icon] },
  };
}

export default async function Page({ params }: PageProps<"/apps/[slug]">) {
  const app = appBySlug((await params).slug);
  if (!app) notFound();
  return <AppDetail app={app} />;
}
