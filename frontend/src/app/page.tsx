
import { strapiFetch } from "@/lib/strapi";

import Hero from "./components/Hero"; 
import IntroSection from "./components/IntroSection";
import ShowcaseSection from "./components/ShowcaseSection";
import StatementSection from "./components/StatementSection";
import GallerySection from "./components/GallerySection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";


// Típusdefiníciók (Itt adhatod meg a szigorú TS típusokat!)
interface StrapiResponse<T> {
  data: T;
}

// 5 percig gyorsítótárazzuk a kéréseket, utána a háttérben frissül
const fetchConfig = {
  next: { revalidate: 0 } 
};

export default async function RolunkPage() {
  // Párhuzamosan indítjuk a kéréseket
  const [servicesRes, pageDataRes] = await Promise.all([
    strapiFetch<StrapiResponse<any[]>>({ path: "services?populate=*", ...fetchConfig }),
    strapiFetch<StrapiResponse<any>>({ path: "homepage?populate=*", ...fetchConfig })
  ]);

  const pageFields = pageDataRes?.data?.attributes || pageDataRes?.data || {};
  const services = servicesRes?.data || [];

  const strapiUrl = process.env.NEXT_PUBLIC_STRAPI_URL;

  return (
    <main className="min-h-screen bg-gray-50">
      <Hero 
        hero_title={pageFields.hero_title}
        stats_number={pageFields.stats_number}
        hero_box_right_image={pageFields.hero_box_right_image}
        hero_image={pageFields.hero_image}
        stats_text={pageFields.stats_text}
        hero_box_left_text={pageFields.hero_box_left_text}
        stats_description={pageFields.stats_description}
        hero_left_button={pageFields.hero_left_button}
      />
      <IntroSection />
      <ShowcaseSection />
      <StatementSection />
      <GallerySection />
      <ContactSection />
      <Footer services={services} strapiUrl={strapiUrl} />
    </main>
  );
}