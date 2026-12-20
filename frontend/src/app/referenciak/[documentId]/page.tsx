import { notFound } from "next/navigation";
import { strapiFetch } from "@/lib/strapi";
import {
  normalizeCategoryItems,
  type ReferenceCategory,
  type StrapiResponse,
  type StrapiSection,
} from "@/lib/references";
import CategoryDetailContent from "./CategoryDetailContent";
import Footer from "../../components/Footer";

export const dynamicParams = false;

const fetchConfig = {
  cache: "force-cache" as const,
};

interface CategoryPageProps {
  params: Promise<{ documentId: string }>;
}

export async function generateStaticParams(): Promise<
  { documentId: string }[]
> {
  const res = await strapiFetch<
    StrapiResponse<Pick<ReferenceCategory, "documentId">[]>
  >({
    path: "references?fields[0]=documentId&pagination[pageSize]=100",
    ...fetchConfig,
  });

  return (res?.data ?? [])
    .filter((item): item is { documentId: string } => Boolean(item.documentId))
    .map((item) => ({ documentId: item.documentId }));
}

export default async function CategoryDetailPage({
  params,
}: CategoryPageProps) {
  const { documentId } = await params;

  const [categoryRes, servicesRes] = await Promise.all([
    strapiFetch<StrapiResponse<ReferenceCategory>>({
      path: `references/${documentId}?populate[borito_kep]=true&populate[kategoria][populate][kategoria_kep]=true`,
      ...fetchConfig,
    }),
    strapiFetch<StrapiResponse<StrapiSection[]>>({
      path: "services?populate=*",
      ...fetchConfig,
    }),
  ]);

  const category = categoryRes?.data;
  if (!category) {
    notFound();
  }

  const strapiUrl =
    process.env.NEXT_PUBLIC_STRAPI_URL ?? process.env.STRAPI_API_URL ?? "";
  const items = normalizeCategoryItems(category, strapiUrl);
  const services = servicesRes?.data ?? [];

  return (
    <main className="min-h-screen bg-white">
      <CategoryDetailContent
        categoryTitle={category.cim?.trim() || "Referenciák"}
        categorySubtitle={category.alcim?.trim() || ""}
        categoryDescription=""
        items={items}
      />
      <Footer services={services} strapiUrl={strapiUrl} />
    </main>
  );
}
