import { strapiFetch } from "@/lib/strapi";
import {
  normalizeCategoryCard,
  type ReferenceCategory,
  type ReferenciakOldalData,
  type StrapiResponse,
  type StrapiSection,
} from "@/lib/references";
import ReferenciakContent from "./[documentId]/ReferenciakContent";
import Footer from "../components/Footer";

const fetchConfig = {
  cache: "force-cache" as const,
};

const REFERENCES_QUERY =
  "references?populate[borito_kep]=true&populate[kategoria][populate][kategoria_kep]=true&sort=cim:asc&pagination[pageSize]=100";

export default async function ReferencesPage() {
  const [referencesRes, servicesRes, pageDataRes] = await Promise.all([
    strapiFetch<StrapiResponse<ReferenceCategory[]>>({
      path: REFERENCES_QUERY,
      ...fetchConfig,
    }),
    strapiFetch<StrapiResponse<StrapiSection[]>>({
      path: "services?populate=*",
      ...fetchConfig,
    }),
    strapiFetch<StrapiResponse<ReferenciakOldalData>>({
      path: "referenciak-oldal",
      ...fetchConfig,
    }),
  ]);

  const pageFields = pageDataRes?.data?.attributes ?? pageDataRes?.data ?? {};
  const rawCategories = referencesRes?.data ?? [];
  const services = servicesRes?.data ?? [];
  const strapiUrl =
    process.env.NEXT_PUBLIC_STRAPI_URL ?? process.env.STRAPI_API_URL ?? "";

  const categories = rawCategories
    .filter((cat) => Boolean(cat.documentId))
    .map((cat) => normalizeCategoryCard(cat, strapiUrl));

  return (
    <main className="min-h-screen bg-white">
      <ReferenciakContent
        title={pageFields.title ?? "Munkáink"}
        description={pageFields.description ?? ""}
        categories={categories}
      />
      <Footer services={services} strapiUrl={strapiUrl} />
    </main>
  );
}
