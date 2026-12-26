import type { Metadata } from "next";
import HomePage from "@/components/pages/home";
import { getKabupatenBesar, getProvinces } from "@/lib/region-service";
import { openGraphBase } from "@/app/shared-metadata";
import { jumbotronHomeMeta } from "@/data/jumbotron";

const { title, description } = jumbotronHomeMeta();

export const metadata: Metadata = {
  title: { absolute: `${title} | Akademi ASN` },
  description,
  alternates: { canonical: "/" },
  openGraph: { ...openGraphBase, url: "/" },
};

export default async function Home() {
  const [provinces, cities] = await Promise.all([getProvinces(), getKabupatenBesar()]);
  return <HomePage provinces={provinces} cities={cities} />;
}
