export type IntroProps = {
  title: string;
  description: string;
  cityLink?: { name: string; href: string };
};

const Intro = ({ title, description, cityLink }: IntroProps) => (
  <section id="intro" aria-labelledby="intro-title" className="bg-background">
    <div className="container-section">
      <h2 id="intro-title" className="text-2xl font-bold text-primary-dark md:text-3xl">
        {title}
      </h2>

      <p className="mt-4 max-w-3xl leading-relaxed text-foreground/80">{description}</p>

      {/* Plain <a>, as in RegionLinks: no prefetch of an uncached ISR page. */}
      {cityLink && (
        <p className="mt-4 max-w-3xl leading-relaxed text-foreground/80">
          Lihat juga{" "}
          <a href={cityLink.href} className="text-primary hover:underline">
            {cityLink.name}
          </a>
          .
        </p>
      )}
    </div>
  </section>
);

export default Intro;
