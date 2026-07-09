import RolunkContent from "./RolunkContent"; 
import Footer from "../components/Footer";

async function getServices() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_STRAPI_URL}/api/services`, {
    cache: 'no-store' 
  });
  if (!res.ok) return { data: [] };
  return res.json();
}

async function getPageData() {
  const query = "?populate[story]=*&populate[experienceStat]=*&populate[valueCards]=*";

  const res = await fetch(`${process.env.NEXT_PUBLIC_STRAPI_URL}/api/rolunk-oldal${query}`, {
    cache: 'no-store'
  }); 
  
  // NYOMKÖVETÉS: Ha a Strapi hibát dob, azt most azonnal látni fogjuk a VS Code terminálban
  if (!res.ok) {
    console.error("RÓLUNK STRAPI FETCH HIBA! Státusz kód:", res.status);
    return { data: null };
  }
  
  const json = await res.json();
  // Kiíratjuk a nyers adatot, hogy lásd, egyáltalán átjön-e a 'title' és a 'description'
  console.log("=== RÓLUNK NYERS ADAT ===", JSON.stringify(json, null, 2));
  return json; 
}

export default async function RolunkPage() {
  const [servicesData, pageData] = await Promise.all([ 
    getServices(),
    getPageData()
  ]);

  const pageFields = pageData?.data?.attributes || pageData?.data || {}; 
  const services = servicesData?.data || []; 
  const strapiUrl = process.env.NEXT_PUBLIC_STRAPI_URL; 

  return (
    <main>
      <RolunkContent
        title={pageFields.title}
        description={pageFields.description}
        story={pageFields.story}
        experienceStat={pageFields.experienceStat}
        valueCards={pageFields.valueCards}
        qualityTitle={pageFields.qualityTitle}
        qualityDescription={pageFields.qualityDescription}
        />
      <Footer services={services} strapiUrl={strapiUrl} />
    </main>
  );
}