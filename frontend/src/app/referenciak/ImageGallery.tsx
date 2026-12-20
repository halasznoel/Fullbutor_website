"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import CustomCTA from "@/app/components/CustomCTA";
import type { NormalizedGalleryItem } from "@/lib/references";

export interface ImageGalleryProps {
  items: NormalizedGalleryItem[];
  categoryTitle: string;
  activeIndex: number | null;
  onSelectIndex: (index: number) => void;
  onClose: () => void;
}

export default function ImageGallery({
  items,
  categoryTitle,
  activeIndex,
  onSelectIndex,
  onClose,
}: ImageGalleryProps) {
  const isOpen =
    activeIndex !== null && activeIndex >= 0 && activeIndex < items.length;
  const currentItem = isOpen ? items[activeIndex] : null;

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow || "unset";
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowRight" && items.length > 1) {
        onSelectIndex(activeIndex === items.length - 1 ? 0 : activeIndex + 1);
      } else if (e.key === "ArrowLeft" && items.length > 1) {
        onSelectIndex(activeIndex === 0 ? items.length - 1 : activeIndex - 1);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, activeIndex, items.length, onClose, onSelectIndex]);

  const handlePrev = () => {
    if (activeIndex === null || items.length <= 1) return;
    onSelectIndex(activeIndex === 0 ? items.length - 1 : activeIndex - 1);
  };

  const handleNext = () => {
    if (activeIndex === null || items.length <= 1) return;
    onSelectIndex(activeIndex === items.length - 1 ? 0 : activeIndex + 1);
  };

  return (
    <AnimatePresence>
      {isOpen && currentItem && activeIndex !== null && (
        <motion.div
          key="image-gallery-modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: "easeInOut" }}
          className="fixed inset-0 z-[100] bg-[#0a0a0a]/95 backdrop-blur-xl overflow-y-auto overflow-x-hidden flex flex-col items-center cursor-pointer select-none"
          onClick={onClose}
        >
          <button
            type="button"
            aria-label="Galéria bezárása"
            onClick={(e) => {
              e.stopPropagation();
              onClose();
            }}
            className="fixed top-6 right-6 z-[110] text-white/70 hover:text-white p-3 rounded-full bg-white/10 hover:bg-white/20 transition-all cursor-pointer backdrop-blur-md"
          >
            <X size={24} />
          </button>

          <div className="w-full flex flex-col items-center justify-start py-20 px-4 md:px-12">
            <div
              className="max-w-3xl w-full text-center mt-4 mb-12 cursor-default"
              onClick={(e) => e.stopPropagation()}
            >
              <span className="text-[#B5A490] text-lg font-bold tracking-widest uppercase mb-4 block">
                {categoryTitle}
              </span>
              <h2 className="text-4xl md:text-6xl font-light text-white mb-6 tracking-tight">
                {currentItem.title}
              </h2>
              {currentItem.description && (
                <p className="text-neutral-400 text-lg font-light leading-relaxed max-w-2xl mx-auto">
                  {currentItem.description}
                </p>
              )}
            </div>

            <div className="relative w-full max-w-5xl h-[50vh] md:h-[65vh] flex items-center justify-center mb-6">
              {items.length > 1 && (
                <button
                  type="button"
                  aria-label="Előző kép"
                  onClick={(e) => {
                    e.stopPropagation();
                    handlePrev();
                  }}
                  className="absolute -left-2 md:-left-16 z-10 text-white/70 hover:text-white p-3 rounded-full bg-white/5 hover:bg-white/20 transition-all cursor-pointer"
                >
                  <ChevronLeft size={32} />
                </button>
              )}

              <div className="relative w-full h-full flex items-center justify-center">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={currentItem.id}
                    src={currentItem.imageUrl}
                    alt={currentItem.imageAlt}
                    onClick={(e) => e.stopPropagation()}
                    className="absolute max-w-full max-h-full object-contain rounded-2xl drop-shadow-2xl cursor-default"
                    initial={{ opacity: 0, scale: 0.98, filter: "blur(8px)" }}
                    animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                    exit={{ opacity: 0, scale: 1.02, filter: "blur(8px)" }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                  />
                </AnimatePresence>
              </div>

              {items.length > 1 && (
                <button
                  type="button"
                  aria-label="Következő kép"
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

            {items.length > 1 && (
              <div
                className="text-white/50 tracking-widest text-sm font-light mb-16 cursor-default"
                onClick={(e) => e.stopPropagation()}
              >
                {activeIndex + 1} / {items.length}
              </div>
            )}

            <div
              className="w-full max-w-4xl mb-10 cursor-default"
              onClick={(e) => e.stopPropagation()}
            >
              <CustomCTA />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
