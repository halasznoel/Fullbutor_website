import Image from "next/image";
import Link from "next/link";
import Hero from "./components/Hero"; // 1. Beimportáljuk a Hero-t

// ... (Az interface és a getServices függvény MARAD UGYANAZ, ne töröld ki!)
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

async function getServices() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_STRAPI_URL}/api/services?populate=*`);
  if (!res.ok) throw new Error('Hiba történt az adatok lekérésekor');
  return res.json();
}

export default async function Home() {
  const { data }: { data: Service[] } = await getServices();
  const strapiUrl = process.env.NEXT_PUBLIC_STRAPI_URL;

  return (
    <main className="min-h-screen bg-gray-50">
      
      {/* 2. Itt a Hero szekció - Teljes szélességben! */}
      <Hero />

      {/* 3. A Szolgáltatások lista - Keretbe zárva */}
      <div id="szolgaltatasok" className="max-w-6xl mx-auto p-8 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Miben segíthetünk?</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Fedezze fel széleskörű szolgáltatásainkat az egyszerű polcoktól a komplett konyhabútorokig.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {data.map((service) => (
            <Link 
              key={service.id} 
              href={`/szolgaltatas/${service.slug}`}
              className="group block bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1"
            >
              <div className="relative w-full h-64 overflow-hidden">
                <Image 
                  src={`${strapiUrl}${service.cover.url}`} 
                  alt={service.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                  unoptimized={true}
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300"></div>
              </div>

              <div className="p-8">
                <h3 className="text-2xl font-bold mb-3 text-gray-800 group-hover:text-blue-600 transition-colors">{service.title}</h3>
                <div className="text-blue-600 font-bold flex items-center gap-2">
                  Részletek 
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}