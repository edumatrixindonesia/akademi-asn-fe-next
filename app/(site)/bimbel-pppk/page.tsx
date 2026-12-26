import type { Metadata } from "next";
import BimbelPppkPage from "@/components/pages/bimbel-pppk";
import { getKabupatenBesar, getProvinces } from "@/lib/region-service";
import { openGraphBase } from "@/app/shared-metadata";

export const metadata: Metadata = {
  title: {
    absolute: "Bimbel PPPK Online & Offline Terbaik | Akademi ASN",
  },
  description:
    "Bimbel PPPK online untuk formasi teknis, guru, dan tenaga kesehatan. Belajar terarah dengan mentor, materi, latihan soal, dan tryout CAT.",
  alternates: { canonical: "/bimbel-pppk" },
  openGraph: { ...openGraphBase, url: "/bimbel-pppk" },
};

export default async function Page() {
  const [provinces, cities] = await Promise.all([getProvinces(), getKabupatenBesar()]);
  return <BimbelPppkPage provinces={provinces} cities={cities} />;
}
