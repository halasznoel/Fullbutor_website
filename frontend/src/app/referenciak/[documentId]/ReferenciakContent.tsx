import Link from "next/link";
import { notFound } from "next/navigation";
import ContactCTA from "../../components/ContactCTA"; 
import ImageGallery from "../../components/ImageGallery"; 
import Footer from "../../components/Footer"; 

interface ReferenceDetail {
  id: number;
  documentId: string;
  title: string;
  category: string;
  description?: string;
  image: {
    url: string;
    alternativeText: string;
  }[];
}

async function getReference(documentId: string) {
  const strapiUrl = process.env.NEXT_PUBLIC_STRAPI_URL;
  const res = await fetch(`${strapiUrl}/api/references/${documentId}?populate=*`, {
    cache: 'no-store'
  });

  if (!res.ok) return null;
  return res.json();
}

async function getServices() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_STRAPI_URL}/api/services?populate=*`, {
    cache: 'no-store' 
  });
  if (!res.ok) return { data: [] };
  return res.json();
}

export default async function ReferenceDetailPage({ params }: { params: Promise<{ documentId: string }> }) {
  // A paraméterek kibontása (tökéletes!)
  const { documentId } = await params;
  
  // Adatok lekérése
  const [referenceResponse, servicesResponse] = await Promise.all([
    getReference(documentId),
    getServices()
  ]);

  const item: ReferenceDetail = referenceResponse?.data;
  const strapiUrl = process.env.NEXT_PUBLIC_STRAPI_URL || "";

  // Ha rossz URL-t írt be a user, Next.js 404-es oldalra viszi
  if (!item) {
    return notFound();
  }

  return (
    <main className="bg-white">
      <div className="min-h-screen pt-32 pb-20 px-6">
        <div className="max-w-4xl mx-auto">
          
          <Link 
            href="/referenciak"
            className="inline-flex items-center text-sm text-gray-500 hover:text-black mb-8 transition-colors"
          >
            ← Vissza a munkáinkhoz
          </Link>

          <div className="mb-10">
            <span className="text-xs font-bold tracking-widest uppercase text-gray-400">
              {item.category}
            </span>
            <h1 className="text-3xl md:text-5xl font-light text-gray-900 mt-2 mb-6">
              {item.title}
            </h1>
          </div>

          {/* GALÉRIA: Ez a komponens kapja meg a Strapi képeket */}
          <ImageGallery images={item.image} strapiUrl={strapiUrl} />

          <div className="prose prose-lg text-gray-600 font-light mb-12 mt-12"> 
             <p>
               {item.description || "Ehhez a projekthez még nem töltöttek fel részletes leírást."}
             </p>
          </div>

          <ContactCTA />

        </div>
      </div>

      <Footer services={servicesResponse.data} strapiUrl={strapiUrl} />
    </main>
  );
}