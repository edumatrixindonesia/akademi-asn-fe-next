import type { KotaPopulerProps } from "@/components/sections/kota-populer";
import { regionLink, type Region } from "@/lib/location-tree";

const kotaPopuler = (track: string, basePath: string) => (cities: Region[]) =>
  ({
    title: `${track} di Kota Populer`,
    description: `Langsung buka halaman ${track} Akademi ASN untuk kota atau kabupaten Anda.`,
    items: cities.map(regionLink(basePath)),
  }) satisfies KotaPopulerProps;

export const kotaPopulerHome = kotaPopuler("Bimbel CPNS, PPPK & BUMN", "");
export const kotaPopulerCpns = kotaPopuler("Bimbel CPNS", "/bimbel-cpns");
export const kotaPopulerPppk = kotaPopuler("Bimbel PPPK", "/bimbel-pppk");
export const kotaPopulerBumn = kotaPopuler("Bimbel BUMN", "/bimbel-bumn");
