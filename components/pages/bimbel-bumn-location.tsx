import Breadcrumb from "@/components/sections/breadcrumb";
import Jumbotron from "@/components/sections/jumbotron";
import Intro from "@/components/sections/intro";
import Keunggulan from "@/components/sections/keunggulan";
import MasterTeacher from "@/components/sections/master-teacher";
import Materi from "@/components/sections/materi";
import PaketProgram from "@/components/sections/paket-program";
import KelasOffline from "@/components/sections/kelas-offline";
import Seleksi from "@/components/sections/seleksi";
import PassingGrade from "@/components/sections/passing-grade";
import UpdateSeleksi from "@/components/sections/update-seleksi";
import TantanganSeleksi from "@/components/sections/tantangan-seleksi";
import Lembaga from "@/components/sections/lembaga";
import Testimoni from "@/components/sections/testimoni";
import Jangkauan from "@/components/sections/jangkauan";
import LokasiLain from "@/components/sections/lokasi-lain";
import BimbelLainnya from "@/components/sections/bimbel-lainnya";
import CtaFooter from "@/components/sections/cta-footer";
import ArtikelTerbaru from "@/components/sections/artikel-terbaru";
import Faq from "@/components/sections/faq";
import MediaMassa from "@/components/sections/media-massa";
import { breadcrumbBumnLocation } from "@/data/breadcrumb";
import { jumbotronBumnLocation } from "@/data/jumbotron";
import { introBumnLocation } from "@/data/intro";
import { keunggulanLocation } from "@/data/keunggulan";
import { masterTeacher } from "@/data/master-teacher";
import { materiBumnLocation } from "@/data/materi";
import { paketProgramLocation } from "@/data/paket-program";
import { kelasOfflineLocation } from "@/data/kelas-offline";
import { seleksiBumn } from "@/data/seleksi";
import { passingGradeBumn } from "@/data/passing-grade";
import { updateSeleksiBumn } from "@/data/update-seleksi";
import { tantanganSeleksiBumn } from "@/data/tantangan-seleksi";
import { lembaga } from "@/data/lembaga";
import { testimoni } from "@/data/testimoni";
import { jangkauanBumnLocation } from "@/data/jangkauan";
import { lokasiLainBumnLocation } from "@/data/lokasi-lain";
import { bimbelLainnyaBumnLocation } from "@/data/bimbel-lainnya";
import { ctaFooterLocation } from "@/data/cta-footer";
import { faqBumn } from "@/data/faq";
import { mediaMassa } from "@/data/media-massa";
import { artikelTerbaru } from "@/data/artikel-terbaru";
import { konsultasiPage, pageKonsultasiUrl } from "@/data/contact";
import {
  headlineLabel,
  locationLabel,
  type ResolvedLocation,
} from "@/lib/location-tree";

type BimbelBumnLocationProps = { location: ResolvedLocation };

const BimbelBumnLocation = ({ location }: BimbelBumnLocationProps) => {
  const label = locationLabel(location);
  const konsultasiUrl = pageKonsultasiUrl(konsultasiPage.bumn, label);
  const terbaru = artikelTerbaru();
  const kelasOffline = kelasOfflineLocation(location);
  return (
    <main className="flex-1">
      <Breadcrumb {...breadcrumbBumnLocation(location)} />
      <Jumbotron
        {...jumbotronBumnLocation(konsultasiUrl, headlineLabel(location))}
      />
      <Intro {...introBumnLocation(location)} />
      <Keunggulan {...keunggulanLocation(label)} />
      <MasterTeacher {...masterTeacher} />
      <Materi {...materiBumnLocation(konsultasiUrl, label)} />
      <PaketProgram {...paketProgramLocation(konsultasiUrl, label)} />
      {kelasOffline && <KelasOffline {...kelasOffline} />}
      <Seleksi {...seleksiBumn} />
      <UpdateSeleksi {...updateSeleksiBumn} />
      <PassingGrade {...passingGradeBumn} />
      <TantanganSeleksi {...tantanganSeleksiBumn(konsultasiUrl)} />
      <Lembaga {...lembaga} />
      <Testimoni {...testimoni} />
      <Jangkauan {...jangkauanBumnLocation(location)} />
      <LokasiLain {...lokasiLainBumnLocation(location)} />
      <BimbelLainnya {...bimbelLainnyaBumnLocation(location)} />
      <CtaFooter {...ctaFooterLocation(konsultasiUrl, label)} />
      <MediaMassa {...mediaMassa} />
      <Faq {...faqBumn} />
      {terbaru && <ArtikelTerbaru {...terbaru} />}
    </main>
  );
};

export default BimbelBumnLocation;
