import ProjectGrid from ".././components/ProjectGrid";

async function getReferences() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_STRAPI_URL}/api/references?populate=*`, {
    cache: 'no-store'
  });
  
  if (!res.ok) throw new Error('Nem sikerült betölteni a referenciákat');
  
  return res.json();
}

export default async function ReferencesPage() {
  const response = await getReferences();
  const strapiUrl = process.env.NEXT_PUBLIC_STRAPI_URL || "";

  return (
    <div className="min-h-screen bg-white pt-32 pb-20 px-6">
      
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
        <ProjectGrid items={response.data} strapiUrl={strapiUrl} />
      </div>

    </div>
  );
}