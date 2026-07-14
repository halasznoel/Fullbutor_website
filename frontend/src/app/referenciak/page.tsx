// src/app/referenciak/page.tsx
import ReferenciakContent from "./[documentId]/ReferenciakContent"; // A fenti tiszta komponenst importáljuk be!
import Footer from "../components/Footer";

// Szolgáltatások lekérése a Footerhez
async function getServices() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_STRAPI_URL}/api/services?populate=*`, {
    cache: 'no-store' 
  });
  if (!res.ok) return { data: [] };
  return res.json();
}

// Referenciák oldal globális adatainak (Cím, Alcím) lekérése
async function getPageData() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_STRAPI_URL}/api/referenciak-oldal`, {
    cache: 'no-store'
  });
  if (!res.ok) {
    console.error("🚨 REFERENCIAK OLDAL FETCH HIBA!", res.status);
    return { data: null };
  }
  return res.json();
}

// Összes egyedi referencia munka lekérése a rácshoz
async function getReferences() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_STRAPI_URL}/api/references?populate=*`, {
    cache: 'no-store'
  });
  if (!res.ok) throw new Error('Nem sikerült betölteni a referenciákat');
  return res.json();
}

export default async function ReferencesPage() {
  const [referencesResponse, servicesResponse, pageData] = await Promise.all([
    getReferences(),
    getServices(),
    getPageData()
  ]);

  const pageFields = pageData?.data?.attributes || pageData?.data || {};
  const strapiUrl = process.env.NEXT_PUBLIC_STRAPI_URL || "";
  const references = referencesResponse?.data || [];

  return (
    <main className="min-h-screen bg-white">
      {/* Átadjuk az adatokat a tiszta listázó komponensnek */}
      <ReferenciakContent
        title={pageFields.title}
        description={pageFields.description}
        references={references}
        strapiUrl={strapiUrl}
      />
      <Footer services={servicesResponse.data} strapiUrl={strapiUrl} />
    </main>
  );
}