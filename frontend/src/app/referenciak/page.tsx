import ProjectGrid from "../components/ProjectGrid";
import Footer from "../components/Footer"; // Importáljuk a Footert

// 1. Lekérjük a referenciákat
async function getReferences() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_STRAPI_URL}/api/references?populate=*`, {
    cache: 'no-store'
  });
  if (!res.ok) throw new Error('Nem sikerült betölteni a referenciákat');
  return res.json();
}

// 2. Lekérjük a szolgáltatásokat a Footerhez (hogy ne legyen hiba)
async function getServices() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_STRAPI_URL}/api/services?populate=*`, {
    cache: 'no-store' 
  });
  if (!res.ok) return { data: [] };
  return res.json();
}

export default async function ReferencesPage() {
  // Párhuzamosan lekérjük a két adatot, hogy gyorsabb legyen
  const [referencesResponse, servicesResponse] = await Promise.all([
    getReferences(),
    getServices()
  ]);

  const strapiUrl = process.env.NEXT_PUBLIC_STRAPI_URL || "";

  return (
    <main className="min-h-screen bg-white">
      <div className="pt-32 pb-20 px-6">
        {/* FEJLÉC */}
        <div className="max-w-7xl mx-auto mb-16 text-center">
          <h1 className="text-4xl md:text-6xl font-light text-gray-900 mb-6 tracking-tight">
            Konyhabútoraink
          </h1>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg font-light">
            Egyedi tervezésű konyhák, ahol a funkcionalitás találkozik a stílussal.
            Nézze meg legújabb munkáinkat!
          </p>
        </div>

        {/* RÁCS MEGJELENÍTÉSE */}
        <div className="max-w-7xl mx-auto">
          {/* A ProjectGrid egy kliens komponens kell legyen ("use client"), ami fogadja az adatot */}
          <ProjectGrid items={referencesResponse.data} strapiUrl={strapiUrl} />
        </div>
      </div>

      {/* FOOTER */}
      <Footer services={servicesResponse.data} strapiUrl={strapiUrl} />
    </main>
  );
}