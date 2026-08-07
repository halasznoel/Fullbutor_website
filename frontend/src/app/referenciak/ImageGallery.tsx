"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import CustomCTA from "@/app/components/CustomCTA";

export interface ProjectData {
  title?: string;
  category: string;
  description?: string;
  image: any;
}

export interface GalleryProps {
  project: ProjectData | null;
  strapiUrl: string;
  onClose: () => void;
}

export default function ImageGallery({ project, strapiUrl, onClose }: GalleryProps) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  
  // PRÉMIUM JAVÍTÁS (EXIT ANIMÁCIÓHOZ): 
  // Megjegyezzük az utolsó érvényes projektet, hogy az exit animáció alatt is renderelni tudjunk adatvesztés nélkül.
  const [frozenProject, setFrozenProject] = useState<ProjectData | null>(null);

  useEffect(() => {
    if (project) {
      setFrozenProject(project);
      setActiveImageIndex(0); // Új megnyitáskor az első képre ugorjunk
      document.body.style.overflow = "hidden"; // Háttér görgetés letiltása
    } else {
      // Csak egy kis késleltetéssel oldjuk fel a görgetést, miután az exit animáció lefutott
      const timer = setTimeout(() => {
        document.body.style.overflow = "unset";
      }, 400);
      return () => clearTimeout(timer);
    }
  }, [project]);

  // Mindig a jelenleg látható vagy az éppen kilépő projekt adatait használjuk
  const displayProject = project || frozenProject;

  // Biztonságos kép-kicsomagolás
  const rawImages = displayProject?.image?.data || displayProject?.image || [];
  const images = Array.isArray(rawImages) ? rawImages : [rawImages];
  const safeIndex = (activeImageIndex >= 0 && activeImageIndex < images.length) ? activeImageIndex : 0;
  const currentImage = images[safeIndex];
  const imageUrl = currentImage?.attributes?.url || currentImage?.url || "";

  // Billentyűzet figyelése
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [project, activeImageIndex, images]);

  if (!displayProject || !currentImage) return null;

  const handlePrev = () => {
    setActiveImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <AnimatePresence>
      {/* 
        A feltételt átírtuk 'project !== null'-ra, de a belső részek a 'displayProject'-et renderelik!
        Ez garantálja, hogy a bezáráskor lefut az 'exit' animáció, de nem omlik össze a kód.
      */}
      {project !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: "easeInOut" }}
          className="fixed inset-0 z-[100] bg-[#0a0a0a]/95 backdrop-blur-xl overflow-y-auto overflow-x-hidden flex flex-col items-center cursor-pointer select-none"
          onClick={onClose} // Bárhol a háttérre kattintva azonnal és finoman bezáródik
        >
          
          {/* FIX BEZÁRÓ GOMB */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onClose();
            }}
            className="fixed top-6 right-6 z-[110] text-white/70 hover:text-white p-3 rounded-full bg-white/10 hover:bg-white/20 transition-all cursor-pointer backdrop-blur-md"
          >
            <X size={24} />
          </button>

          {/* BELSŐ GÖRGETHETŐ KONTÉNER */}
          <div className="w-full flex flex-col items-center justify-start py-20 px-4 md:px-12">
            
            {/* SZÖVEGES FEJLÉC (Védve a kattintástól, normál kurzorral) */}
            <div 
              className="max-w-3xl w-full text-center mt-4 mb-12 cursor-default"
              onClick={(e) => e.stopPropagation()} // Itt nem záródik be
            >
              <span className="text-[#B5A490] text-lg font-bold tracking-widest uppercase mb-4 block">
                {displayProject.category}
              </span>
              <h2 className="text-4xl md:text-6xl font-light text-white mb-6 tracking-tight">
                {displayProject.title}
              </h2>
              {displayProject.description && (
                <p className="text-neutral-400 text-lg font-light leading-relaxed max-w-2xl mx-auto">
                  {displayProject.description}
                </p>
              )}
            </div>

            {/* KÉP ÉS NYILAK KONTÉNERE */}
            {/* Figyelem: Magán ezen a nagy h-[70vh] dobozon NINCS stopPropagation, 
                így ha a kép mellett lévő üres térre kattintasz, a galéria bezáródik! */}
            <div className="relative w-full max-w-5xl h-[50vh] md:h-[65vh] flex items-center justify-center mb-6">
              
              {/* Balra nyíl (Megkapta a stopPropagation-t, hogy kattintásra ne csukódjon be az ablak) */}
              {images.length > 1 && (
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    handlePrev();
                  }}
                  className="absolute -left-2 md:-left-16 z-10 text-white/70 hover:text-white p-3 rounded-full bg-white/5 hover:bg-white/20 transition-all cursor-pointer"
                >
                  <ChevronLeft size={32} />
                </button>
              )}

              {/* ABSZOLÚT KÉP-RENDERELÉS (Kiküszöböli a flickeringet és az ugrálást) */}
              <div className="relative w-full h-full flex items-center justify-center">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={safeIndex}
                    src={
                      imageUrl.startsWith("/")
                        ? `${strapiUrl}${imageUrl}`
                        : imageUrl
                    }
                    alt={currentImage?.attributes?.alternativeText || currentImage?.alternativeText || "Nagyított kép"}
                    // JAVÍTÁS: A képre kattintás védett, és visszaállítja a kurzort alapértelmezettre
                    onClick={(e) => e.stopPropagation()}
                    className="absolute max-w-full max-h-full object-contain rounded-2xl drop-shadow-2xl cursor-default"
                    initial={{ opacity: 0, scale: 0.98, filter: "blur(8px)" }}
                    animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                    exit={{ opacity: 0, scale: 1.02, filter: "blur(8px)" }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                  />
                </AnimatePresence>
              </div>

              {/* Jobbra nyíl */}
              {images.length > 1 && (
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    handleNext();
                  }}
                  className="absolute -right-2 md:-right-16 z-10 text-white/70 hover:text-white p-3 rounded-full bg-white/5 hover:bg-white/20 transition-all cursor-pointer"
                >
                  <ChevronRight size={32} />
                </button>
              )}
            </div>

            {/* Képszámláló */}
            {images.length > 1 && (
              <div 
                className="text-white/50 tracking-widest text-sm font-light mb-16 cursor-default"
                onClick={(e) => e.stopPropagation()}
              >
                {safeIndex + 1} / {images.length}
              </div>
            )}

            {/* MEGJELENÍTETT CUSTOM CTA */}
            <div 
              className="w-full max-w-4xl mb-10 cursor-default"
              onClick={(e) => e.stopPropagation()} // A CTA-ra kattintva nem záródik be
            >
              <CustomCTA />
            </div>

          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}