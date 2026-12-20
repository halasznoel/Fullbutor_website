import { strapiFetch } from "@/lib/strapi";
import RolunkContent from "./RolunkContent";
import Footer from "../components/Footer";

// Típusdefiníciók (Itt adhatod meg a szigorú TS típusokat!)
interface StrapiResponse<T> {
  data: T;
}

// 5 percig gyorsítótárazzuk a kéréseket, utána a háttérben frissül
const fetchConfig = {
  cache: "force-cache" as const,
};

export default async function RolunkPage() {
  // Párhuzamosan indítjuk a kéréseket
  const [servicesRes, pageDataRes] = await Promise.all([
    strapiFetch<StrapiResponse<any[]>>({
      path: "services?populate=*",
      ...fetchConfig,
    }),
    strapiFetch<StrapiResponse<any>>({
      path: "rolunk-oldal?populate=*",
      ...fetchConfig,
    }),
  ]);

  const pageFields = pageDataRes?.data?.attributes || pageDataRes?.data || {};
  const services = servicesRes?.data || [];

  const strapiUrl = process.env.NEXT_PUBLIC_STRAPI_URL;

  return (
    <main className="min-h-screen bg-white">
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
