"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";

export interface StrapiMediaData {
  attributes?: { url: string };
  url?: string;
}

export interface StrapiMedia {
  data?: StrapiMediaData | StrapiMediaData[];
  url?: string;
}

function getMediaUrl(media?: StrapiMedia | null): string | null {
  if (!media) return null;
  if (typeof media.url === "string" && media.url) return media.url;
  const data = Array.isArray(media.data) ? media.data[0] : media.data;
  if (!data) return null;
  return data.attributes?.url || data.url || null;
}

export interface GalleryPageAttributes {
  first_title?: string;
  first_description?: string;
  first_image?: StrapiMedia;
  second_title?: string;
  second_description?: string;
  second_image?: StrapiMedia;
  third_title?: string;
  third_description?: string;
  third_image?: StrapiMedia;
  fourth_title?: string;
  fourth_description?: string;
  fourth_image?: StrapiMedia;
  strapiUrl?: string;
}

export default function GallerySection(props: GalleryPageAttributes) {
  const {
    first_title,
    first_description,
    first_image,
    second_title,
    second_description,
    second_image,
    third_title,
    third_description,
    third_image,
    fourth_title,
    fourth_description,
    fourth_image,
    strapiUrl = "http://localhost:1337",
  } = props;

  const rawFirstImg = getMediaUrl(first_image);
  const finalFirstImg = rawFirstImg
    ? rawFirstImg.startsWith("/")
      ? `${strapiUrl}${rawFirstImg}`
      : rawFirstImg
    : null;

  const rawSecondImg = getMediaUrl(second_image);
  const finalSecondImg = rawSecondImg
    ? rawSecondImg.startsWith("/")
      ? `${strapiUrl}${rawSecondImg}`
      : rawSecondImg
    : null;

  const rawThirdImg = getMediaUrl(third_image);
  const finalThirdImg = rawThirdImg
    ? rawThirdImg.startsWith("/")
      ? `${strapiUrl}${rawThirdImg}`
      : rawThirdImg
    : null;

  const rawFourthImg = getMediaUrl(fourth_image);
  const finalFourthImg = rawFourthImg
    ? rawFourthImg.startsWith("/")
      ? `${strapiUrl}${rawFourthImg}`
      : rawFourthImg
    : null;

  const slides = [
    {
      src: finalFirstImg || null,
      title: first_title || "",
      description: first_description || "",
    },
    {
      src: finalSecondImg || null,
      title: second_title || "",
      description: second_description || "",
    },
    {
      src: finalThirdImg || null,
      title: third_title || "",
      description: third_description || "",
    },
    {
      src: finalFourthImg || null,
      title: fourth_title || "",
      description: fourth_description || "",
    },
  ];

  const targetRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end end"],
  });

  // A vízszintes eltolás mértéke a 4 dia esetén
  const x = useTransform(scrollYProgress, [0, 1], ["0vw", "-300vw"]);

  return (
    <section ref={targetRef} className="relative h-[600vh] bg-neutral-900">
      <div className="sticky top-0 h-screen w-screen flex items-center overflow-hidden">
        <motion.div className="flex" style={{ x }}>
          {slides.map((slide, index) => (
            <div
              key={index}
              className="relative w-screen h-screen flex-shrink-0"
            >
              {/* Kép háttér [cite: 32] */}
              {slide.src && (
                <Image
                  src={slide.src}
                  alt={slide.title || "Galéria kép"}
                  fill
                  className="object-cover"
                />
              )}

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
