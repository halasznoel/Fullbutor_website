import Image from "next/image";
import { BlocksRenderer } from '@strapi/blocks-react-renderer';

interface Service {
  id: number;
  documentId: string;
  title: string;
  description: any[]; // A Blocks mező egy tömb
  cover: {
    url: string;
  };
}

async function getService(slug: string) {
  // Itt használjuk a "B" opciót a szűréshez + a képeket is kérjük (populate)
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_STRAPI_URL}/api/services?filters[slug][$eq]=${slug}&populate=*`
  );

  if (!res.ok) {
    throw new Error("Hiba a lekérésben");
  }

  return res.json();
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { data } = await getService(slug);
  
  // Mivel a szűrés mindig tömböt ad vissza, kivesszük az első elemet
  const service = data[0];
  const strapiUrl = process.env.NEXT_PUBLIC_STRAPI_URL;

  // Ha véletlenül rossz címet írtunk be, és nincs találat:
  if (!service) {
    return <div className="p-10 text-center text-red-500">Nem található ilyen szolgáltatás!</div>;
  }

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Fejléc kép (Hero section) */}
      <div className="relative w-full h-96 bg-gray-900">
        <Image
          src={`${strapiUrl}${service.cover.url}`}
          alt={service.title}
          fill
          className="object-cover opacity-80"
          unoptimized={true}
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <h1 className="text-5xl font-bold text-white shadow-lg">{service.title}</h1>
        </div>
      </div>

      {/* Tartalom */}
      <div className="max-w-4xl mx-auto p-8 bg-white -mt-20 relative rounded-xl shadow-xl z-10">
        <h2 className="text-2xl font-bold mb-4 text-gray-800">Leírás</h2>
        <div className="text-gray-600 leading-relaxed prose">
            <BlocksRenderer content={service.description} />
        </div>
        
        <div className="mt-8">
            <a href="/" className="text-blue-600 hover:underline">← Vissza a főoldalra</a>
        </div>
      </div>
    </main>
  );
}