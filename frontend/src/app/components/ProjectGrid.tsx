"use client";

import Image from "next/image";
import { motion } from "framer-motion";

interface Reference {
  id: number;
  documentId: string;
  title: string;
  category: string;
  description?: string;
  image: any;
}

interface GridProps {
  items: Reference[];
  strapiUrl: string;
  // ÚJ: Ez a függvény szól a szülőnek, hogy rákattintottak egy kártyára
  onProjectClick: (project: Reference) => void; 
}

export default function ProjectGrid({ items, strapiUrl, onProjectClick }: GridProps) {
  return (
    <motion.div 
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12"
      initial="hidden"
      animate="visible"
      variants={{
        hidden: { opacity: 0 },
        visible: {
          opacity: 1,
          transition: { staggerChildren: 0.2 }
        }
      }}
    >
      {items.map((item) => {
         const rawImages = item.image?.data || item.image || [];
         const images = Array.isArray(rawImages) ? rawImages : [rawImages];
         const mainImage = images[0];

         if (!mainImage || !mainImage.url) return null;

         return (
          <motion.div 
            key={item.id}
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 }
            }}
            transition={{ duration: 0.5 }}
            // JAVÍTÁS: <Link> helyett egy kattintható div lett
            onClick={() => onProjectClick(item)}
            className="group cursor-pointer block"
          >
            {/* KÉP TÁROLÓ */}
            <div className="relative aspect-[4/3] overflow-hidden rounded-sm bg-gray-100 mb-4">
              <Image
                src={mainImage.url.startsWith("/") ? `${strapiUrl}${mainImage.url}` : mainImage.url}
                alt={item.title}
                fill
                unoptimized
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-300" />
            </div>

            {/* CÍM */}
            <div>
              <h3 className="text-xl font-medium text-gray-900 group-hover:text-gray-600 transition-colors">
                {item.title}
              </h3>
              <p className="text-sm text-gray-400 mt-1">{item.category || "Egyedi bútor"}</p>
            </div>
          </motion.div>
         );
      })}
    </motion.div>
  );
}