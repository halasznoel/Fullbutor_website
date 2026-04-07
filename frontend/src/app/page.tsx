import Hero from "./components/Hero"; 
import IntroSection from "./components/IntroSection";
import ShowcaseSection from "./components/ShowcaseSection";
import StatementSection from "./components/StatementSection";
import GallerySection from "./components/GallerySection"; // Javítva a név
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";


// Környezeti változó ellenőrzése a fájl szintjén
const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL;

async function getHomepage() {
  if (!STRAPI_URL) return null; // Megelőzzük a "fetch failed" hibát
  
  try {
    const res = await fetch(`${STRAPI_URL}/api/homepage?populate=*`, {
      cache: 'no-store'
    });
    if (!res.ok) return null;
    return res.json();
  } catch (error) {
    console.error("Főoldal lekérési hiba:", error);
    return null;
  }
}

async function getServices() {
  if (!STRAPI_URL) return { data: [] };

  try {
    const res = await fetch(`${STRAPI_URL}/api/services?populate=*`, {
      cache: 'no-store' 
    });
    if (!res.ok) return { data: [] };
    return res.json();
  } catch (error) {
    console.error("Szolgáltatások lekérési hiba:", error);
    return { data: [] };
  }
}

export default async function Home() {
  // Párhuzamos lekérés az optimális sebességért
  const [servicesData, homeData] = await Promise.all([
    getServices(),
    getHomepage()
  ]);

  const services = servicesData?.data || [];
  const heroData = homeData?.data || null;

  return (
    <main className="min-h-screen bg-gray-50">
      <Hero data={heroData} />
      <IntroSection />
      <ShowcaseSection />
      <StatementSection />
      <GallerySection />
      <ContactSection />
      <Footer services={services} strapiUrl={STRAPI_URL} />
    </main>
  );
}