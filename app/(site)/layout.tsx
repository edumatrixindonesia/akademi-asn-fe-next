import FloatingKonsultasi from "@/components/layouts/floating-konsultasi";
import Footer from "@/components/layouts/footer";
import Navbar from "@/components/layouts/navbar";
import { getKonsultasiUrl } from "@/data/contact";
import { floatingKonsultasiDefault } from "@/data/floating-konsultasi";
import { footerDefault } from "@/data/footer";
import { navbarDefault } from "@/data/navbar";

// Every page except Link Bio, which stands alone (docs/adr/0008-link-bio-outside-site-layout.md).
export default function SiteLayout({ children }: LayoutProps<"/">) {
  // The navbar and the floating button share one Topik Konsultasi (CONTEXT.md).
  const konsultasiUrl = getKonsultasiUrl();

  return (
    <>
      <Navbar {...navbarDefault(konsultasiUrl)} />
      {children}
      <Footer {...footerDefault()} />
      <FloatingKonsultasi {...floatingKonsultasiDefault(konsultasiUrl)} />
    </>
  );
}
