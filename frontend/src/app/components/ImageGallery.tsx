"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react"; // 👈 1. ÚJ IMPORT

interface ImageItem {
  url: string;
  alternativeText: string;
}

interface GalleryProps {
  images: ImageItem[];
  strapiUrl: string;
}

export default function ImageGallery({ images, strapiUrl }: GalleryProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  if (!images || images.length === 0) return null;
  if (images.length === 1) {
    return (
      <div className="relative aspect-video w-full bg-gray-100 rounded-sm overflow-hidden mb-12 shadow-sm">
        <Image
          src={`${strapiUrl}${images[0].url}`}
          alt={images[0].alternativeText || "Referencia kép"}
          fill
          unoptimized
          className="object-cover"
        />
      </div>
    );
  }

  const nextImage = () => {
    setCurrentIndex((prev) => (prev + 1 === images.length ? 0 : prev + 1));
  };

  const prevImage = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  return (
    <div className="relative aspect-video w-full bg-gray-100 rounded-sm overflow-hidden mb-12 shadow-sm group">
      
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
          className="relative w-full h-full"
        >
          <Image
            src={`${strapiUrl}${images[currentIndex].url}`}
            alt={images[currentIndex].alternativeText || "Referencia galéria"}
            fill
            unoptimized
            className="object-cover"
          />
        </motion.div>
      </AnimatePresence>

      {/* 2. ÚJ GOMBOK (Lucide ikonokkal) */}
      
      {/* Bal nyíl */}
      <button
        onClick={prevImage}
        className="absolute left-4 top-1/2 -translate-y-1/2 
                   bg-white/90 text-gray-800 p-3 rounded-full shadow-lg backdrop-blur-sm
                   opacity-0 group-hover:opacity-100 transition-all duration-300 
                   hover:bg-white hover:scale-110 active:scale-95"
      >
        <ChevronLeft size={24} strokeWidth={1.5} />
      </button>

      {/* Jobb nyíl */}
      <button
        onClick={nextImage}
        className="absolute right-4 top-1/2 -translate-y-1/2 
                   bg-white/90 text-gray-800 p-3 rounded-full shadow-lg backdrop-blur-sm
                   opacity-0 group-hover:opacity-100 transition-all duration-300 
                   hover:bg-white hover:scale-110 active:scale-95"
      >
        <ChevronRight size={24} strokeWidth={1.5} />
      </button>

      {/* Pöttyök (Ezek maradtak, csak kicsit igazítottunk rajtuk) */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        {images.map((_, idx) => (
          <div
            key={idx}
            className={`h-2 rounded-full transition-all duration-300 shadow-sm ${
              idx === currentIndex ? "bg-white w-6" : "bg-white/60 w-2 hover:bg-white/80"
            }`}
          />
        ))}
      </div>

    </div>
  );
}