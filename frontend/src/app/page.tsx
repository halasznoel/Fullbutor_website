
import { strapiFetch } from "@/lib/strapi";

import Hero from "./components/Hero"; 
import IntroSection from "./components/IntroSection";
import ShowcaseSection from "./components/ShowcaseSection";
import StatementSection from "./components/StatementSection";
import GallerySection from "./components/GallerySection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";


// Szigorú Típusdefiníciók any nélkül
interface StrapiResponse<T> {
  data: T;
}

interface HomePageAttributes {
  hero_section?: Record<string, unknown>;
  intro_section?: Record<string, unknown>;
  showcase_section?: Record<string, unknown>;
}

// 5 percig gyorsítótárazzuk a kéréseket, utána a háttérben frissül
const fetchConfig = {
  next: { revalidate: 0 } 
};

export default async function HomePage() {
  // JAVÍTVA: A hiányzó &populate és = jelek pótolva lettek a láncolatban
  const pagePath = "homepage?populate[0]=hero_section.hero_image&populate[1]=hero_section.hero_box_right_image&populate[2]=intro_section&populate[3]=showcase_section.left_image&populate[4]=showcase_section.center_image&populate[5]=showcase_section.right_image";

  const [servicesRes, pageDataRes] = await Promise.all([
    strapiFetch<StrapiResponse<Record<string, unknown>[]>>({ 
      path: "services?populate=*", 
      ...fetchConfig 
    }),
    strapiFetch<StrapiResponse<{ attributes?: HomePageAttributes } & HomePageAttributes>>({ 
      path: pagePath, 
      ...fetchConfig 
    })
  ]);

  const pageData = pageDataRes?.data;
  const pageFields = (pageData?.attributes || pageData || {}) as HomePageAttributes;
  const services = servicesRes?.data || [];

  const strapiUrl = process.env.NEXT_PUBLIC_STRAPI_URL || "http://localhost:1337";

  // Biztonságos adatkinyerés
  const heroData = (pageFields.hero_section || {}) as Record<string, unknown>;
  const introData = (pageFields.intro_section || {}) as Record<string, unknown>;
  const showcaseData = (pageFields.showcase_section || {}) as Record<string, unknown>;

  return (
    <main className="min-h-screen bg-gray-50">
      <Hero {...heroData} strapiUrl={strapiUrl} />
      <IntroSection {...introData} />
      <ShowcaseSection {...showcaseData} strapiUrl={strapiUrl} />
      <StatementSection />
      <GallerySection />
      <ContactSection />
      <Footer services={services} strapiUrl={strapiUrl} />
    </main>
  );
}