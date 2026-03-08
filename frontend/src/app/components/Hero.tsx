"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function Hero({ data }: { data: any }) {
  // 1. BIZTONSÁGI CÍM
  const strapiUrl = process.env.NEXT_PUBLIC_STRAPI_URL || "http://localhost:1337";

  // --- 1. NAGY KÉP LOGIKA ---
  // Ellenőrizd: Strapiban 'hero_image' a neve?
  const heroImage = data?.hero_image || null;
  const imageUrl = heroImage?.url 
    ? `${strapiUrl}${heroImage.url}` 
    : "https://images.unsplash.com/photo-1556911220-bff31c812dba?q=80&w=2768&auto=format&fit=crop";

  // --- 2. KIS KÉP LOGIKA (ÚJ!) ---
  const smallImageRaw = data?.hero_box_left_image || null;
  
  const smallImageUrl = smallImageRaw?.url
    ? `${strapiUrl}${smallImageRaw.url}`
    : "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=3874&auto=format&fit=crop";
  // Debuggoláshoz:
  console.log("Nagy kép URL:", imageUrl);
  console.log("Kis kép URL:", smallImageUrl);


  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: { duration: 0.6, ease: "easeOut" } 
    }
  };

  return (
    <section className="min-h-screen bg-[#f9f9f9] pt-24 pb-6 px-4 md:px-6 flex flex-col">
      <motion.div 
        className="flex-1 grid grid-cols-1 md:grid-cols-3 md:grid-rows-2 gap-4 h-full w-full max-w-[1600px] mx-auto"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >

        {/* 1. BLOKK: A NAGY KÉP */}
        <motion.div 
          variants={itemVariants}
          className="relative md:col-span-2 md:row-span-2 rounded-3xl overflow-hidden group bg-gray-100 min-h-[400px] md:min-h-auto"
        >
          {imageUrl && (
            <>
              <Image
                src={imageUrl}
                alt="Konyhabútor inspiráció"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105 z-0"
                unoptimized={true}
              />
              <Link
                href="/referenciak" className="absolute inset-0 z-10"></Link>
            </>
          )}
          
          <div className="absolute inset-0 z-20 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex flex-col justify-end p-8 md:p-12 pointer-events-none">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 leading-tight">
              {data?.hero_title || "A bútor lelke \n nálunk születik..."}
            </h1>
            <p className="text-gray-200 text-lg md:text-xl max-w-md mb-8">
              {data?.description || "Egyedi konyhák és bútorok tervezése, kivitelezése kompromisszumok nélkül."}
            </p>
            <div>
              <Link 
                href="/referenciak" 
                className="inline-flex items-center gap-2 bg-white text-gray-900 px-6 py-3 rounded-full font-medium hover:bg-gray-100 transition-colors"
              >
                Munkáink megtekintése <ArrowRight size={20} />
              </Link>
            </div>
          </div>
        </motion.div>

        {/* 2. BLOKK: SZÖVEGES DOBOZ */}
        <motion.div 
          variants={itemVariants}
          className="relative bg-[#B5A490] rounded-3xl p-8 flex flex-col justify-center items-center text-center text-white min-h-[250px]"
        >
          <span className="text-6xl font-bold mb-2">
            {data?.stats_number || "15+"}
          </span>
          <span className="text-xl font-light opacity-90">
             {data?.stats_text || "Év tapasztalat"}
          </span>
          <div className="w-12 h-1 bg-white/30 mt-6 mb-2 rounded-full"></div>
          <p className="text-xl opacity-80 max-w-[200px]">
            Szakértelem és precizitás minden részletben.
          </p>
        </motion.div>

        {/* 3. BLOKK: KIS KÉP - Most már dinamikus! */}
        <motion.div 
          variants={itemVariants}
          className="relative rounded-3xl overflow-hidden min-h-[250px] group bg-gray-100"
        >
          {smallImageUrl && (
            <>
              <Image
                src={smallImageUrl}
                alt="Irodabútor részlet"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110 z-0"
                unoptimized={true}
              />
              <Link
                  href="/referenciak" className="absolute inset-0 z-10"></Link>
            </>
          )}
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <Link href="/referenciak" className="text-white font-medium text-lg border border-white/50 px-6 py-2 rounded-full backdrop-blur-sm">
              Részletek
            </Link>
          </div>
        </motion.div>

      </motion.div>
    </section>
  );
}