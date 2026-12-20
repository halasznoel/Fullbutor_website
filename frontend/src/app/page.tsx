import { strapiFetch } from "@/lib/strapi";

import Hero from "./components/Hero";
import IntroSection from "./components/IntroSection";
import ShowcaseSection from "./components/ShowcaseSection";
import StatementSection from "./components/StatementSection";
import GallerySection from "./components/GallerySection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";

// --- Típusdefiníciók ---
type StrapiSection = Record<string, unknown>;

interface StrapiResponse<T> {
  data: T | null;
}

interface HomePageAttributes {
  hero_section?: StrapiSection;
  intro_section?: StrapiSection;
  showcase_section?: StrapiSection;
  statement_section?: StrapiSection;
  gallery_section?: StrapiSection;
  contact_section?: StrapiSection;
}

const fetchConfig = {
  cache: "force-cache" as const,
};

// --- API Lekérdezés Építő (Query Builder) ---
const POPULATE_PATHS = [
  "hero_section.hero_image",
  "hero_section.hero_box_right_image",
  "intro_section",
  "showcase_section.left_image",
  "showcase_section.center_image",
  "showcase_section.right_image",
  "statement_section",
  "gallery_section.first_image",
  "gallery_section.second_image",
  "gallery_section.third_image",
  "gallery_section.fourth_image",
  "contact_section.contact_image1",
  "contact_section.contact_image2",
];

// A JS automatikusan összefűzi: "populate[0]=...&populate[1]=..."
const HOMEPAGE_QUERY = `homepage?${POPULATE_PATHS.map((path, i) => `populate[${i}]=${path}`).join("&")}`;

export default async function HomePage() {
  const [servicesRes, pageDataRes] = await Promise.all([
    strapiFetch<StrapiResponse<StrapiSection[]>>({
      path: "services?populate=*",
      ...fetchConfig,
    }),
    strapiFetch<
      StrapiResponse<{ attributes?: HomePageAttributes } & HomePageAttributes>
    >({
      path: HOMEPAGE_QUERY,
      ...fetchConfig,
    }),
  ]);

  // A '?.' és '??' operátorok biztosítják, hogy sose kapjunk undefined errort
  const pageFields = pageDataRes?.data?.attributes ?? pageDataRes?.data ?? {};
  const services = servicesRes?.data ?? [];
  const strapiUrl =
    process.env.NEXT_PUBLIC_STRAPI_URL ?? "http://localhost:1337";

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Közvetlen, biztonságos adatátadás: Ha nincs adat, egy üres objektumot {} adunk át */}
      <Hero {...(pageFields.hero_section ?? {})} strapiUrl={strapiUrl} />
      <IntroSection {...(pageFields.intro_section ?? {})} />
      <ShowcaseSection
        {...(pageFields.showcase_section ?? {})}
        strapiUrl={strapiUrl}
      />
      <StatementSection {...(pageFields.statement_section ?? {})} />
      <GallerySection
        {...(pageFields.gallery_section ?? {})}
        strapiUrl={strapiUrl}
      />
      <ContactSection
        {...(pageFields.contact_section ?? {})}
        strapiUrl={strapiUrl}
      />
      <Footer services={services} strapiUrl={strapiUrl} />
    </main>
  );
}
