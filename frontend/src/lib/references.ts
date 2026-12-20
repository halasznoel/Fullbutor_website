export interface StrapiMedia {
  id?: number;
  documentId?: string;
  url?: string;
  alternativeText?: string | null;
  width?: number | null;
  height?: number | null;
  attributes?: {
    url?: string;
    alternativeText?: string | null;
  };
}

export interface StrapiMediaWrapper {
  data: StrapiMedia | StrapiMedia[] | null;
}

export type StrapiMediaField =
  | StrapiMedia
  | StrapiMedia[]
  | StrapiMediaWrapper
  | null
  | undefined;

export interface KategoriaElem {
  id?: number;
  cim?: string | null;
  kategoria_leiras?: string | null;
  kategoria_kep?: StrapiMediaField;
}

export interface ReferenceCategory {
  id: number;
  documentId: string;
  cim?: string | null;
  alcim?: string | null;
  borito_kep?: StrapiMediaField;
  kategoria?: KategoriaElem[] | null;
}

export interface ReferenciakOldalData {
  title?: string | null;
  description?: string | null;
  attributes?: {
    title?: string | null;
    description?: string | null;
  };
}

export interface StrapiResponse<T> {
  data: T | null;
}

export type StrapiSection = Record<string, unknown>;

export interface ResolvedImage {
  url: string;
  alt: string;
}

export interface NormalizedGalleryItem {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
}

export interface NormalizedCategoryCard {
  documentId: string;
  title: string;
  subtitle: string;
  description: string;
  coverImageUrl: string;
  coverImageAlt: string;
  itemCount: number;
}

function isMediaWrapper(
  value: StrapiMedia | StrapiMedia[] | StrapiMediaWrapper,
): value is StrapiMediaWrapper {
  return !Array.isArray(value) && "data" in value;
}

export function extractFirstMedia(
  mediaField: StrapiMediaField,
  strapiUrl: string,
  fallbackAlt = "Referencia kép",
): ResolvedImage | null {
  if (!mediaField) return null;

  const unwrapped: StrapiMedia | StrapiMedia[] | null = isMediaWrapper(
    mediaField,
  )
    ? mediaField.data
    : mediaField;

  if (!unwrapped) return null;

  const first: StrapiMedia | undefined = Array.isArray(unwrapped)
    ? unwrapped[0]
    : unwrapped;
  if (!first) return null;

  const rawUrl = first.attributes?.url ?? first.url;
  if (!rawUrl) return null;

  const cleanBase = strapiUrl.replace(/\/$/, "");
  const url = rawUrl.startsWith("http")
    ? rawUrl
    : `${cleanBase}${rawUrl.startsWith("/") ? rawUrl : `/${rawUrl}`}`;

  const alt =
    first.attributes?.alternativeText ?? first.alternativeText ?? fallbackAlt;

  return { url, alt };
}

export function normalizeCategoryItems(
  category: ReferenceCategory,
  strapiUrl: string,
): NormalizedGalleryItem[] {
  const entries = category.kategoria ?? [];

  return entries.reduce<NormalizedGalleryItem[]>((acc, entry, index) => {
    const resolved = extractFirstMedia(
      entry.kategoria_kep,
      strapiUrl,
      entry.cim ?? category.cim ?? "Referencia kép",
    );

    if (!resolved) return acc;

    acc.push({
      id: `${category.documentId}-${entry.id ?? index}`,
      title:
        entry.cim?.trim() || `${category.cim?.trim() || "Munka"} #${index + 1}`,
      description: entry.kategoria_leiras?.trim() || "",
      imageUrl: resolved.url,
      imageAlt: resolved.alt,
    });

    return acc;
  }, []);
}

export function normalizeCategoryCard(
  category: ReferenceCategory,
  strapiUrl: string,
): NormalizedCategoryCard {
  const items = normalizeCategoryItems(category, strapiUrl);
  const directCover = extractFirstMedia(
    category.borito_kep,
    strapiUrl,
    category.cim ?? "Kategória borítókép",
  );

  const coverImageUrl = directCover?.url ?? items[0]?.imageUrl ?? "";
  const coverImageAlt =
    directCover?.alt ?? items[0]?.imageAlt ?? category.cim ?? "Kategória";

  return {
    documentId: category.documentId,
    title: category.cim?.trim() || "Névtelen kategória",
    subtitle: category.alcim?.trim() || "",
    description: "",
    coverImageUrl,
    coverImageAlt,
    itemCount: items.length,
  };
}
