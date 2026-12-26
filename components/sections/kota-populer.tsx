import RegionLinks from "@/components/shared/region-links";

export type KotaPopulerProps = {
  title: string;
  description: string;
  items: { name: string; href: string }[];
};

const KotaPopuler = (props: KotaPopulerProps) => (
  <RegionLinks id="kota-populer" className="bg-muted" {...props} />
);

export default KotaPopuler;
