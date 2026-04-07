// src/app/rolunk/page.tsx
import KapcsolatContent from "./KapcsolatContent"; // Az új kliens komponens
import Footer from "../components/Footer";

async function getServices() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_STRAPI_URL}/api/services?populate=*`, {
    cache: 'no-store' 
  });
  if (!res.ok) return { data: [] };
  return res.json();
}

// Ez MARADHAT async, mert Szerver Komponens (nincs rajta a "use client")
export default async function ReferenciakPage() {
  const servicesData = await getServices();
  const services = servicesData?.data || [];
  const strapiUrl = process.env.NEXT_PUBLIC_STRAPI_URL;

  return (
    <main>
      {/* A kliens oldali animált tartalom */}
      <KapcsolatContent />
      {/* A Footer, ami megkapja a szerverről lekért adatokat */}
      <Footer services={services} strapiUrl={strapiUrl} />
    </main>
  );
}