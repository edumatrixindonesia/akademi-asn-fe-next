import type { Metadata } from "next";
import BimbelBumnPage from "@/components/pages/bimbel-bumn";
import { getKabupatenBesar, getProvinces } from "@/lib/region-service";
import { openGraphBase } from "@/app/shared-metadata";

export const metadata: Metadata = {
  title: {
    absolute: "Bimbel BUMN Online & Offline Terbaik | Akademi ASN",
  },
  description:
    "Persiapkan tes BUMN bersama bimbel BUMN online & privat. Pelajari TKD, AKHLAK, Bahasa Inggris, Learning Agility, latihan soal, tryout, dan pembahasan.",
  alternates: { canonical: "/bimbel-bumn" },
  openGraph: { ...openGraphBase, url: "/bimbel-bumn" },
};

export default async function Page() {
  const [provinces, cities] = await Promise.all([getProvinces(), getKabupatenBesar()]);
  return <BimbelBumnPage provinces={provinces} cities={cities} />;
}
