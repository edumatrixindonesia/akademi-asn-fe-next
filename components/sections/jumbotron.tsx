import Image from "next/image";
import { Button } from "@/components/ui/button";

export type JumbotronProps = {
  title: string;
  description: string;
  backgroundImage: string;
  heroImage: string;
  heroImageAlt: string;
  ctas: { label: string; href: string }[];
};

const Jumbotron = ({
  title,
  description,
  backgroundImage,
  heroImage,
  heroImageAlt,
  ctas,
}: JumbotronProps) => (
  <section className="relative isolate overflow-hidden text-primary-foreground text-shadow-sm">
    <Image
      src={backgroundImage}
      alt=""
      fill
      sizes="100vw"
      // The background is the LCP element on mobile, so skip lazy loading.
      // Its dev LCP warning is a known false positive (docs/adr/0006-accept-dev-lcp-warning.md).
      loading="eager"
      fetchPriority="high"
      className="pointer-events-none -z-10 object-cover object-bottom bg-linear-to-r from-primary-dark to-primary"
    />

    <div className="container-section grid items-center gap-8 md:gap-12 xl:gap-18 md:grid-cols-2">
      <div className="order-1 md:order-2 space-y-6 text-left">
        <h1 className="text-4xl font-bold leading-tight md:text-5xl">
          {title}
        </h1>

        <p className="text-md md:text-lg leading-relaxed">{description}</p>

        <div className="flex flex-wrap gap-3">
          {ctas.map((cta) => (
            <Button
              key={cta.label}
              asChild
              size="lg"
              className="bg-cta text-md md:text-lg text-shadow-none px-6 hover:bg-cta/90 text-white"
            >
              {/* In-page anchors (e.g. "#daftar-produk") stay in this tab. */}
              {cta.href.startsWith("#") ? (
                <a href={cta.href}>{cta.label}</a>
              ) : (
                <a href={cta.href} target="_blank" rel="nofollow noopener noreferrer">
                  {cta.label}
                </a>
              )}
            </Button>
          ))}
        </div>
      </div>

      <Image
        src={heroImage}
        alt={heroImageAlt}
        width={477}
        height={594}
        // Capped by max-w-md (448px), so wide viewports never need more.
        sizes="(max-width: 480px) 100vw, 448px"
        preload
        className="order-2 md:order-1 h-auto w-full max-w-md mx-auto"
      />
    </div>
  </section>
);

export default Jumbotron;
