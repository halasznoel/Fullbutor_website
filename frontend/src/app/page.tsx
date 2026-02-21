import Image from "next/image";
import Link from "next/link";
import Hero from "./components/Hero"; 
import IntroSection from "./components/IntroSection";
import ShowcaseSection from "./components/ShowcaseSection";
import StatementSection from "./components/StatementSection";

interface Service {
  id: number;
  documentId: string;
  title: string;
  slug: string;
  description: any;
  cover: {
    url: string;
  };
}

// 1. VISSZATESSZÜK AZ ADATLEKÉRÉST A FŐOLDALHOZ
async function getHomepage() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_STRAPI_URL}/api/homepage?populate=*`, {
    cache: 'no-store'
  });
  if (!res.ok) throw new Error('Hiba a főoldal adatainak lekérésekor');
  return res.json();
}

async function getServices() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_STRAPI_URL}/api/services?populate=*`, {
    cache: 'no-store' 
  });
  if (!res.ok) throw new Error('Hiba történt a szolgáltatások lekérésekor');
  return res.json();
}

export default async function Home() {
  const servicesData = await getServices();
  const services = servicesData.data;
  
  // 2. LEKÉRJÜK A HERO ADATAIT IS
  const homeData = await getHomepage();
  const heroData = homeData.data;
  
  const strapiUrl = process.env.NEXT_PUBLIC_STRAPI_URL;

  return (
    <main className="min-h-screen bg-gray-50">
      
      {/* 3. ÁTADJUK AZ ADATOT A KOMPONENSNEK (data={heroData}) */}
      <Hero data={heroData} />
      <IntroSection />
      <ShowcaseSection />
      <StatementSection />
    </main>
  );
}