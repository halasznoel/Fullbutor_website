import { strapiFetch } from "@/lib/strapi";
import ReferenciakContent from "./[documentId]/ReferenciakContent"; // A fenti tiszta komponenst importáljuk be!
import Footer from "../components/Footer";

// Típusdefiníciók (Itt adhatod meg a szigorú TS típusokat!)
interface StrapiResponse<T> {
  data: T;
}

// 5 percig gyorsítótárazzuk a kéréseket, utána a háttérben frissül
const fetchConfig = {
  cache: "force-cache" as const,
};

export default async function ReferencesPage() {
  // Párhuzamosan indítjuk a kéréseket
  const [referencesRes, servicesRes, pageDataRes] = await Promise.all([
    strapiFetch<StrapiResponse<any[]>>({
      path: "references?populate=*",
      ...fetchConfig,
    }),
    strapiFetch<StrapiResponse<any[]>>({
      path: "services?populate=*",
      ...fetchConfig,
    }),
    strapiFetch<StrapiResponse<any>>({
      path: "referenciak-oldal",
      ...fetchConfig,
    }),
  ]);

  // Biztonságos adat-kicsomagolás fallback értékekkel (ha a fetch null-t adna vissza)
  const pageFields = pageDataRes?.data?.attributes || pageDataRes?.data || {};
  const references = referencesRes?.data || [];
  const services = servicesRes?.data || [];

  const strapiUrl = process.env.STRAPI_API_URL || "";

  return (
    <main className="min-h-screen bg-white">
      {/* Átadjuk az adatokat a tiszta listázó komponensnek */}
      <ReferenciakContent
        title={pageFields.title}
        description={pageFields.description}
        references={references}
        strapiUrl={strapiUrl}
      />
      <Footer services={services} strapiUrl={strapiUrl} />
    </main>
  );
}
