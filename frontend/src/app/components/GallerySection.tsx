"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";

// Az adatstruktúra bővítése: a képek mellé címeket és leírásokat rendelünk 
const slides = [
  {
    src: "/images/GallerySection/nagykep1.jpg",
    title: "Minimalista Design",
    description: "A letisztult formák és a funkcionalitás tökéletes egyensúlya minden konyhában."
  },
  {
    src: "/images/GallerySection/nagykep2.jpg",
    title: "Prémium Alapanyagok",
    description: "Válogatott faanyagok és tartós felületek, melyek évtizedekig kiszolgálják Önt."
  },
  {
    src: "/images/GallerySection/nagykep3.jpg",
    title: "Egyedi Megoldások",
    description: "Nincs két egyforma otthon. Minden centimétert az Ön igényeihez igazítunk."
  },
  {
    src: "/images/GallerySection/nagykep4.jpg",
    title: "Modern Technológia",
    description: "Precíziós gyártási folyamatok a legapróbb részletektől a teljes kivitelezésig."
  }
];

export default function GallerySection() {
  const targetRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end end"]
  });

  // A vízszintes eltolás mértéke a 4 dia esetén
  const x = useTransform(scrollYProgress, [0, 1], ["0vw", "-300vw"]);

  return (
    <section ref={targetRef} className="relative h-[600vh] bg-neutral-900">
      <div className="sticky top-0 h-screen w-screen flex items-center overflow-hidden">
        <motion.div className="flex" style={{ x }}>
          {slides.map((slide, index) => (
            <div key={index} className="relative w-screen h-screen flex-shrink-0">
              
              {/* Kép háttér [cite: 32] */}
              <Image 
                src={slide.src} 
                alt={slide.title} 
                fill 
                className="object-cover"
                unoptimized={true}
              />

              {/* Sötétítő réteg, hogy a szöveg olvasható legyen */}
              <div className="absolute inset-0 bg-black/40" />

              {/* Animált szöveges tartalom */}
              <div className="absolute inset-0 flex flex-col justify-center px-12 md:px-24 max-w-4xl">
                
                {/* Cím animációja */}
                <motion.h3 
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, margin: "-10%" }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="text-5xl md:text-8xl font-bold text-white mb-6"
                >
                  {slide.title}
                </motion.h3>

                {/* Leírás animációja */}
                <motion.p 
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, margin: "-10%" }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                  className="text-xl md:text-2xl text-gray-200 font-light max-w-xl leading-relaxed"
                >
                  {slide.description}
                </motion.p>
                
                {/* Sorszám jelző */}
                <div className="mt-12 text-white/30 text-lg font-mono tracking-widest">
                  0{index + 1} / 0{slides.length}
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}