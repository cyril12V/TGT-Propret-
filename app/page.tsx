import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { FloatingPhone } from "@/components/layout/FloatingPhone";
import { Hero } from "@/components/sections/Hero";
import { EngagementsBand } from "@/components/sections/EngagementsBand";
import { About } from "@/components/sections/About";
import { Services } from "@/components/sections/Services";
import { Realisations } from "@/components/sections/Realisations";
import { WhyUs } from "@/components/sections/WhyUs";
import { ZonesBand } from "@/components/sections/ZonesBand";
import { Testimonials } from "@/components/sections/Testimonials";
import { BlogPreview } from "@/components/sections/BlogPreview";
import { ContactBand } from "@/components/sections/ContactBand";
import { SITE, buildStats } from "@/lib/constants";
import { getGooglePlaceData } from "@/lib/google-reviews";
import { webPageJsonLd } from "@/lib/seo";

export default async function HomePage() {
  // Même appel que la section avis : Next le met en cache et le dédoublonne,
  // il n'y a donc qu'une requête vers Google pour toute la page.
  const { rating, reviewCount } = await getGooglePlaceData();
  const stats = buildStats({ rating, reviewCount });

  return (
    <>
      <Nav />
      <main id="main">
        <Hero stats={stats} />
        <EngagementsBand />
        <About />
        <Services />
        <Realisations />
        <WhyUs />
        <ZonesBand />
        <Testimonials />
        <BlogPreview />
        {/* La section de candidature a été déplacée sur /recrutement : les
            annonces Google arrivent ici, et un prospect ne doit pas finir sa
            lecture sur « postuler ». Le bloc devis ci-dessus clôt la page. */}
        <ContactBand />
      </main>
      <Footer />
      <FloatingPhone />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            webPageJsonLd({
              title: `${SITE.tagline} | ${SITE.name}`,
              description: SITE.description,
              path: "/",
              speakableSelectors: ["h1", ".hero-sub", "[data-speakable]"],
            }),
          ),
        }}
      />
    </>
  );
}
