// src/app/szolgaltatasok/page.tsx
import SzolgaltatasokContent from "./SzolgaltatasokContent";
import Footer from "../components/Footer";

// 1. Lekérjük a szolgáltatások listáját a Footerhez
async function getServices() { // A Strapi API végpontját hívjuk meg a szolgáltatások listájának lekéréséhez
  const res = await fetch(`${process.env.NEXT_PUBLIC_STRAPI_URL}/api/services`, {
    cache: 'no-store' 
  }); // A 'no-store' opció biztosítja, hogy mindig a legfrissebb adatokat kapjuk a Strapi-tól, és ne használjon cache-t
  return res.ok ? res.json() : { data: [] }; // Ha a lekérés sikeres, visszaadjuk a JSON adatot, különben egy üres tömböt adunk vissza
}

// 2. Lekérjük a gyűjtőoldal testreszabható szövegeit (Single Type)
async function getPageData() {
  // Ez a mágikus sor bontja ki a Strapi komponenseket ÉS a bennük lévő képeket is!
  const query = "?populate[processSteps][populate]=*&populate[partners][populate]=*&populate[valueProps][populate]=*";
  
  const res = await fetch(`${process.env.NEXT_PUBLIC_STRAPI_URL}/api/services-page${query}`, {
    cache: 'no-store' // Kikapcsoljuk a Next.js gyorstárazását, hogy mindig a friss adat jöjjön
  });
  
  return res.ok ? res.json() : { data: null };
}

export default async function SzolgaltatasokPage() { // A Next.js oldal komponens, amely a szolgáltatások oldalát rendereli
  // Párhuzamos lekérés: egyszerre indul el mindkét folyamat (gyorsabb betöltés)
  const [servicesData, pageData] = await Promise.all([
    getServices(),
    getPageData()
  ]); // A Promise.all() metódus lehetővé teszi, hogy egyszerre várjuk meg mindkét aszinkron művelet befejeződését, így optimalizálva a betöltési időt

  // Biztonságos adatkinyerés
  const pageFields = pageData?.data?.attributes || pageData?.data || {}; // Ha a Strapi válaszban nincs 'attributes' mező, akkor a 'data' mezőt használjuk, különben egy üres objektumot adunk vissza
  const services = servicesData?.data || []; // Ha a Strapi válaszban nincs 'data' mező, akkor egy üres tömböt adunk vissza
  const strapiUrl = process.env.NEXT_PUBLIC_STRAPI_URL; // A Strapi URL-t környezeti változóként tároljuk, így könnyen konfigurálható a fejlesztési és éles környezet között

  return (
    <main>
      {/* Átadjuk a Strapiból lekért szövegeket a kliens komponensnek */}
      <SzolgaltatasokContent 
        strapiUrl={strapiUrl}
        title={pageFields.title}
        description={pageFields.description}
        processSubtitle={pageFields.processSubtitle}
        processTitle={pageFields.processTitle}
        processSteps={pageFields.processSteps}
        partnersSubtitle={pageFields.partnersSubtitle}
        partners={pageFields.partners}
        valuesSubtitle={pageFields.valuesSubtitle}
        valuesTitle={pageFields.valuesTitle}
        valueProps={pageFields.valueProps}
        ctaTitle={pageFields.ctaTitle}
        ctaDescription={pageFields.ctaDescription}
        ctaButtonText={pageFields.ctaButtonText}
      />
      
      <Footer services={services} strapiUrl={strapiUrl} /> {/* A Footer komponensnek átadjuk a szolgáltatások listáját és a Strapi URL-t, hogy a láblécben dinamikusan megjeleníthessük a szolgáltatásokat */}
    </main>
  );
}