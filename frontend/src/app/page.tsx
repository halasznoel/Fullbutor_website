import Image from "next/image";
import Link from "next/link";
import Hero from "./components/Hero"; 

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

      {/* SZOLGÁLTATÁSOK LISTA */}
      <div id="szolgaltatasok" className="max-w-7xl mx-auto p-6 md:p-12 py-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-light text-gray-900 mb-6">
            Miben segíthetünk?
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg font-light">
            Fedezze fel széleskörű szolgáltatásainkat az egyszerű polcoktól a komplett konyhabútorokig.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          {services.map((service: Service) => {
             const imageUrl = service.cover?.url ? `${strapiUrl}${service.cover.url}` : null;
             
             return (
              <Link 
                key={service.id} 
                href={`/szolgaltatas/${service.slug}`}
                className="group block bg-white rounded-xl overflow-hidden hover:shadow-xl transition-all duration-500 border border-gray-100"
              >
                <div className="relative w-full aspect-[4/3] overflow-hidden bg-gray-100">
                  {imageUrl ? (
                    <Image 
                      src={imageUrl} 
                      alt={service.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                  ) : (
                    <div className="flex items-center justify-center h-full text-gray-400">Nincs kép</div>
                  )}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500"></div>
                </div>

                <div className="p-8">
                  <h3 className="text-xl font-medium mb-3 text-gray-900 group-hover:text-gray-600 transition-colors">
                    {service.title}
                  </h3>
                  <div className="text-gray-400 text-sm font-medium flex items-center gap-2 mt-4">
                    Részletek megtekintése
                    <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </main>
  );
}