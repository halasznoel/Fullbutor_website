"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { NormalizedCategoryCard } from "@/lib/references";

interface ReferenciakContentProps {
  title: string;
  description?: string;
  categories: NormalizedCategoryCard[];
}

export default function ReferenciakContent({
  title,
  description,
  categories,
}: ReferenciakContentProps) {
  return (
    <div className="pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto mb-16 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-6xl font-light text-gray-900 mb-6 tracking-tight"
        >
          {title}
        </motion.h1>
        {description && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-gray-500 max-w-2xl mx-auto text-lg font-light leading-relaxed"
          >
            {description}
          </motion.p>
        )}
      </div>

      <div className="max-w-7xl mx-auto">
        {categories.length === 0 ? (
          <p className="text-center text-gray-500 py-12 font-light">
            Jelenleg nincsenek feltöltött kategóriák.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {categories.map((cat, index) => (
              <motion.div
                key={cat.documentId}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: Math.min(index * 0.05, 0.3),
                }}
              >
                <Link
                  href={`/referenciak/${cat.documentId}`}
                  className="group block"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-gray-100 mb-4 shadow-sm">
                    {cat.coverImageUrl ? (
                      <img
                        src={cat.coverImageUrl}
                        alt={cat.coverImageAlt}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-gray-400 text-sm">
                        Nincs borítókép
                      </div>
                    )}
                    {cat.itemCount > 0 && (
                      <span className="absolute bottom-3 right-3 bg-black/65 text-white text-xs px-3 py-1 rounded-full backdrop-blur-sm">
                        {cat.itemCount} kép
                      </span>
                    )}
                  </div>

                  <h2 className="text-xl font-medium text-gray-900 group-hover:text-[#B5A490] transition-colors">
                    {cat.title}
                  </h2>
                  {(cat.subtitle || cat.description) && (
                    <p className="text-sm text-gray-500 mt-1 line-clamp-2 font-light">
                      {cat.subtitle || cat.description}
                    </p>
                  )}
                </Link>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
