import type { Metadata } from "next";
import BimbelCpnsPage from "@/components/pages/bimbel-cpns";
import { getKabupatenBesar, getProvinces } from "@/lib/region-service";
import { openGraphBase } from "@/app/shared-metadata";

export const metadata: Metadata = {
  title: {
    absolute: "Bimbel CPNS Online & Offline Terbaik | Akademi ASN",
  },
  description:
    "Ikuti bimbel CPNS online & offline terbaik untuk persiapan SKD & SKB. Materi TWK, TIU, TKP, tryout CAT, pembahasan soal, dan pendampingan tutor.",
  alternates: { canonical: "/bimbel-cpns" },
  openGraph: { ...openGraphBase, url: "/bimbel-cpns" },
};

export default async function Page() {
  const [provinces, cities] = await Promise.all([getProvinces(), getKabupatenBesar()]);
  return <BimbelCpnsPage provinces={provinces} cities={cities} />;
}
