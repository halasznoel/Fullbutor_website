// src/app/szolgaltatasok/page.tsx
import SzolgaltatasokContent from "./SzolgaltatasokContent";
import Footer from "../components/Footer";

async function getServices() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_STRAPI_URL}/api/services?populate=*`, {
    cache: 'no-store' 
  });
  return res.ok ? res.json() : { data: [] };
}

async function getPageData() {
  const query = "?populate[processSteps]=*&populate[partners][populate]=*&populate[valueProps]=*";
  // Csak azt a komponenst kérjük el, ami már létezik a Strapidban, így nem kapunk 400-as hibát!
  const res = await fetch(`${process.env.NEXT_PUBLIC_STRAPI_URL}/api/services-page${query}`, {
    cache: 'no-store'
  });
  
  // Ha a Strapi hibát ad vissza, azt most látni fogjuk a terminálban
  if (!res.ok) {
    console.error("STRAPI FETCH HIBA! Státusz kód:", res.status);
    return { data: null };
  }
  
  return res.json();
}

export default async function SzolgaltatasokPage() {
  const [servicesData, pageData] = await Promise.all([
    getServices(),
    getPageData()
  ]);

  // EZ A NYOMKERESŐ: Megmutatja a teljes nyers JSON-t a terminálodban !!!
  console.log("=== RAW STRAPI DATA ===", JSON.stringify(pageData, null, 2));

  // Kicsomagolás (Strapi v4 vagy v5 szerint)
  const pageFields = pageData?.data?.attributes || pageData?.data || {};
  const services = servicesData?.data || [];
  const strapiUrl = process.env.NEXT_PUBLIC_STRAPI_URL;

  return (
    <main>
      {/* Átadjuk a tiszta adatokat a kliensnek */}
      <SzolgaltatasokContent 
        strapiUrl={strapiUrl}
        title={pageFields.title}
        description={pageFields.description}
        processSubtitle={pageFields.processSubtitle}
        processTitle={pageFields.processTitle}
        processSteps={pageFields.processSteps || pageFields.process_steps}
        partners={pageFields.partners}
        partnersSubtitle={pageFields.partnersSubtitle}
        valuesSubtitle={pageFields.valuesSubtitle}
        valuesTitle={pageFields.valuesTitle}
        valueProps={pageFields.valueProps || pageFields.value_props}
        ctaTitle={pageFields.ctaTitle}
        ctaDescription={pageFields.ctaDescription}
        ctaButtonText={pageFields.ctaButtonText}
      />
      
      <Footer services={services} strapiUrl={strapiUrl} />
    </main>
  );
}