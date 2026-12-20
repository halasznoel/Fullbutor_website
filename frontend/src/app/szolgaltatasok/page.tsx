import { strapiFetch } from "@/lib/strapi";
import SzolgaltatasokContent from "./SzolgaltatasokContent";
import Footer from "../components/Footer";

// Típusdefiníciók (Itt adhatod meg a szigorú TS típusokat!)
interface StrapiResponse<T> {
  data: T;
}

// 5 percig gyorsítótárazzuk a kéréseket, utána a háttérben frissül
const fetchConfig = {
  cache: "force-cache" as const,
};

export default async function SzolgaltatasokPage() {
  // Párhuzamosan indítjuk a kéréseket
  const pageFetchPath =
    "services-page?populate[partners][populate]=logo&populate[processSteps][populate]=*&populate[valueProps][populate]=*";

  const [servicesRes, pageDataRes] = await Promise.all([
    strapiFetch<StrapiResponse<any[]>>({
      path: "services?populate=*",
      ...fetchConfig,
    }),
    strapiFetch<StrapiResponse<any>>({ path: pageFetchPath, ...fetchConfig }),
  ]);

  const pageFields = pageDataRes?.data?.attributes || pageDataRes?.data || {};
  const services = servicesRes?.data || [];
  const strapiUrl =
    process.env.NEXT_PUBLIC_STRAPI_URL || "http://localhost:1337";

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
