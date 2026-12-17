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
import { breadcrumbCpnsLocation } from "@/data/breadcrumb";
import { jumbotronCpnsLocation } from "@/data/jumbotron";
import { introCpnsLocation } from "@/data/intro";
import { keunggulanLocation } from "@/data/keunggulan";
import { masterTeacher } from "@/data/master-teacher";
import { materiCpnsLocation } from "@/data/materi";
import { paketProgramLocation } from "@/data/paket-program";
import { kelasOfflineLocation } from "@/data/kelas-offline";
import { seleksiCpns } from "@/data/seleksi";
import { passingGradeCpns } from "@/data/passing-grade";
import { updateSeleksiCpns } from "@/data/update-seleksi";
import { tantanganSeleksiCpns } from "@/data/tantangan-seleksi";
import { lembaga } from "@/data/lembaga";
import { testimoni } from "@/data/testimoni";
import { jangkauanCpnsLocation } from "@/data/jangkauan";
import { lokasiLainCpnsLocation } from "@/data/lokasi-lain";
import { bimbelLainnyaCpnsLocation } from "@/data/bimbel-lainnya";
import { ctaFooterLocation } from "@/data/cta-footer";
import { faqCpns } from "@/data/faq";
import { mediaMassa } from "@/data/media-massa";
import { artikelTerbaru } from "@/data/artikel-terbaru";
import { konsultasiPage, pageKonsultasiUrl } from "@/data/contact";
import {
  headlineLabel,
  locationLabel,
  type ResolvedLocation,
} from "@/lib/location-tree";

type BimbelCpnsLocationProps = { location: ResolvedLocation };

const BimbelCpnsLocation = ({ location }: BimbelCpnsLocationProps) => {
  const label = locationLabel(location);
  const konsultasiUrl = pageKonsultasiUrl(konsultasiPage.cpns, label);
  const terbaru = artikelTerbaru();
  const kelasOffline = kelasOfflineLocation(location);
  return (
    <main className="flex-1">
      <Breadcrumb {...breadcrumbCpnsLocation(location)} />
      <Jumbotron
        {...jumbotronCpnsLocation(konsultasiUrl, headlineLabel(location))}
      />
      <Intro {...introCpnsLocation(location)} />
      <Keunggulan {...keunggulanLocation(label)} />
      <MasterTeacher {...masterTeacher} />
      <Materi {...materiCpnsLocation(konsultasiUrl, label)} />
      <PaketProgram {...paketProgramLocation(konsultasiUrl, label)} />
      {kelasOffline && <KelasOffline {...kelasOffline} />}
      <Seleksi {...seleksiCpns} />
      <UpdateSeleksi {...updateSeleksiCpns} />
      <PassingGrade {...passingGradeCpns} />
      <TantanganSeleksi {...tantanganSeleksiCpns(konsultasiUrl)} />
      <Lembaga {...lembaga} />
      <Testimoni {...testimoni} />
      <Jangkauan {...jangkauanCpnsLocation(location)} />
      <LokasiLain {...lokasiLainCpnsLocation(location)} />
      <BimbelLainnya {...bimbelLainnyaCpnsLocation(location)} />
      <CtaFooter {...ctaFooterLocation(konsultasiUrl, label)} />
      <MediaMassa {...mediaMassa} />
      <Faq {...faqCpns} />
      {terbaru && <ArtikelTerbaru {...terbaru} />}
    </main>
  );
};

export default BimbelCpnsLocation;
