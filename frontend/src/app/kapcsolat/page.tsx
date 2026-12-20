import { strapiFetch } from "@/lib/strapi";
import KapcsolatContent from "./KapcsolatContent";
import Footer from "../components/Footer";

// Típusdefiníciók (Itt adhatod meg a szigorú TS típusokat!)
interface StrapiResponse<T> {
  data: T;
}

// 5 percig gyorsítótárazzuk a kéréseket, utána a háttérben frissül
const fetchConfig = {
  cache: "force-cache" as const,
};

export default async function KapcsolatPage() {
  // Párhuzamosan indítjuk a kéréseket
  const [servicesRes, pageDataRes] = await Promise.all([
    strapiFetch<StrapiResponse<any[]>>({
      path: "services?populate=*",
      ...fetchConfig,
    }),
    strapiFetch<StrapiResponse<any>>({
      path: "kapcsolat-oldal?populate=*",
      ...fetchConfig,
    }),
  ]);

  const pageFields = pageDataRes?.data?.attributes || pageDataRes?.data || {};
  const services = servicesRes?.data || [];

  const strapiUrl = process.env.NEXT_PUBLIC_STRAPI_URL;

  return (
    <main>
      {/* A kliens oldali animált tartalom */}
      <KapcsolatContent
        cim={pageFields.cim}
        leiras={pageFields.leiras}
        adatok={pageFields.adatok}
      />
      {/* A Footer, ami megkapja a szerverről lekért adatokat */}
      <Footer services={services} strapiUrl={strapiUrl} />
    </main>
  );
}
