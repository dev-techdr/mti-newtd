import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { UkLanding } from "@/components/ads/UkLanding";

export const metadata: Metadata = {
  title: "Hip & Knee Replacement in India | Medical Tourism by TechDr",
  description:
    "Explore self-funded hip and knee replacement treatment options in India. Request an individual treatment estimate from Medical Tourism by TechDr.",
  robots: { index: false, follow: false },
};

export default async function UkAdsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (locale !== "en") notFound();
  setRequestLocale(locale);
  return (
    <UkLanding
      pixelId={process.env.NEXT_PUBLIC_META_PIXEL_ID ?? ""}
      turnstileSiteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? ""}
    />
  );
}
