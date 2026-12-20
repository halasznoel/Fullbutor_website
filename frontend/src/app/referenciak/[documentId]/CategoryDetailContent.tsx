"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import type { NormalizedGalleryItem } from "@/lib/references";
import ImageGallery from "@/app/referenciak/ImageGallery";

interface CategoryDetailContentProps {
  categoryTitle: string;
  categorySubtitle?: string;
  categoryDescription?: string;
  items: NormalizedGalleryItem[];
}

export default function CategoryDetailContent({
  categoryTitle,
  categorySubtitle,
  categoryDescription,
  items,
}: CategoryDetailContentProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <div className="pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-10">
          <Link
            href="/referenciak"
            className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-gray-900 transition-colors"
          >
            <ArrowLeft size={18} />
            Vissza a kategóriákhoz
          </Link>
        </div>

        <div className="text-center mb-16">
          {categorySubtitle && (
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="text-[#B5A490] text-sm font-semibold tracking-widest uppercase block mb-3"
            >
              {categorySubtitle}
            </motion.span>
          )}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-6xl font-light text-gray-900 mb-6 tracking-tight"
          >
            {categoryTitle}
          </motion.h1>
          {categoryDescription && (
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="text-gray-500 max-w-2xl mx-auto text-lg font-light leading-relaxed"
            >
              {categoryDescription}
            </motion.p>
          )}
        </div>

        {items.length === 0 ? (
          <p className="text-center text-gray-500 py-12 font-light">
            Ebben a kategóriában hamarosan megjelennek a referenciaképeink.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {items.map((item, index) => (
              <motion.button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(index)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: Math.min(index * 0.05, 0.3),
                }}
                className="group text-left cursor-pointer focus:outline-none"
              >
                <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-gray-100 mb-4 shadow-sm">
                  <img
                    src={item.imageUrl}
                    alt={item.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <h2 className="text-lg font-medium text-gray-900 group-hover:text-[#B5A490] transition-colors">
                  {item.title}
                </h2>
                {item.description && (
                  <p className="text-sm text-gray-500 mt-1 font-light leading-relaxed">
                    {item.description}
                  </p>
                )}
              </motion.button>
            ))}
          </div>
        )}
      </div>

      <ImageGallery
        items={items}
        categoryTitle={categoryTitle}
        activeIndex={activeIndex}
        onSelectIndex={setActiveIndex}
        onClose={() => setActiveIndex(null)}
      />
    </div>
  );
}
