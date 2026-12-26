import Breadcrumb from "@/components/sections/breadcrumb";
import Jumbotron from "@/components/sections/jumbotron";
import Keunggulan from "@/components/sections/keunggulan";
import MasterTeacher from "@/components/sections/master-teacher";
import Materi from "@/components/sections/materi";
import PaketProgram from "@/components/sections/paket-program";
import Seleksi from "@/components/sections/seleksi";
import PassingGrade from "@/components/sections/passing-grade";
import UpdateSeleksi from "@/components/sections/update-seleksi";
import TantanganSeleksi from "@/components/sections/tantangan-seleksi";
import Lembaga from "@/components/sections/lembaga";
import Testimoni from "@/components/sections/testimoni";
import Jangkauan from "@/components/sections/jangkauan";
import KotaPopuler from "@/components/sections/kota-populer";
import BimbelLainnya from "@/components/sections/bimbel-lainnya";
import CtaFooter from "@/components/sections/cta-footer";
import ArtikelTerbaru from "@/components/sections/artikel-terbaru";
import Faq from "@/components/sections/faq";
import MediaMassa from "@/components/sections/media-massa";
import { breadcrumbBumn } from "@/data/breadcrumb";
import { jumbotronBumn } from "@/data/jumbotron";
import { keunggulan } from "@/data/keunggulan";
import { masterTeacher } from "@/data/master-teacher";
import { materiBumn } from "@/data/materi";
import { paketProgram } from "@/data/paket-program";
import { seleksiBumn } from "@/data/seleksi";
import { passingGradeBumn } from "@/data/passing-grade";
import { updateSeleksiBumn } from "@/data/update-seleksi";
import { tantanganSeleksiBumn } from "@/data/tantangan-seleksi";
import { lembaga } from "@/data/lembaga";
import { testimoni } from "@/data/testimoni";
import { jangkauanBumn } from "@/data/jangkauan";
import { kotaPopulerBumn } from "@/data/kota-populer";
import { bimbelLainnyaBumn } from "@/data/bimbel-lainnya";
import { ctaFooter } from "@/data/cta-footer";
import { faqBumn } from "@/data/faq";
import { mediaMassa } from "@/data/media-massa";
import { artikelTerbaru } from "@/data/artikel-terbaru";
import { konsultasiPage, pageKonsultasiUrl } from "@/data/contact";
import type { Region } from "@/lib/location-tree";

type BimbelBumnProps = { provinces: Region[]; cities: Region[] };

const BimbelBumn = ({ provinces, cities }: BimbelBumnProps) => {
  const konsultasiUrl = pageKonsultasiUrl(konsultasiPage.bumn);
  const terbaru = artikelTerbaru();
  return (
    <main className="flex-1">
      <Breadcrumb {...breadcrumbBumn} />
      <Jumbotron {...jumbotronBumn(konsultasiUrl)} />
      <Keunggulan {...keunggulan} />
      <MasterTeacher {...masterTeacher} />
      <Materi {...materiBumn(konsultasiUrl)} />
      <PaketProgram {...paketProgram(konsultasiUrl)} />
      <Seleksi {...seleksiBumn} />
      <UpdateSeleksi {...updateSeleksiBumn} />
      <PassingGrade {...passingGradeBumn} />
      <TantanganSeleksi {...tantanganSeleksiBumn(konsultasiUrl)} />
      <Lembaga {...lembaga} />
      <Testimoni {...testimoni} />
      <Jangkauan {...jangkauanBumn(provinces)} />
      <KotaPopuler {...kotaPopulerBumn(cities)} />
      <BimbelLainnya {...bimbelLainnyaBumn} />
      <CtaFooter {...ctaFooter(konsultasiUrl)} />
      <MediaMassa {...mediaMassa} />
      <Faq {...faqBumn} />
      {terbaru && <ArtikelTerbaru {...terbaru} />}
    </main>
  );
};

export default BimbelBumn;
