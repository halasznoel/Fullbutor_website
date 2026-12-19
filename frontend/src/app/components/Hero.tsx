"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, Variants } from "framer-motion";
import { ArrowRight } from "lucide-react";

export interface StrapiMediaData {
  attributes?: { url: string };
  url?: string;
}

export interface StrapiMedia {
  data?: StrapiMediaData | StrapiMediaData[];
  url?: string;
}

export interface HeroPageAttributes {
  hero_title?: string;
  hero_box_left_text?: string;
  hero_image?: StrapiMedia;
  stats_number?: string;
  hero_box_right_image?: StrapiMedia;
  stats_text?: string;
  strapiUrl?: string;
  stats_description?: string;
  hero_left_button?: string;
}

function getMediaUrl(media?: StrapiMedia | null): string | null {
  if (!media) return null;
  if (typeof media.url === "string" && media.url) return media.url;
  const data = Array.isArray(media.data) ? media.data[0] : media.data;
  if (!data) return null;
  return data.attributes?.url || data.url || null;
}

export default function HeroSection(props: HeroPageAttributes) {
  const {
    hero_title,
    hero_box_left_text,
    hero_box_right_image,
    stats_number,
    hero_image,
    stats_text,
    stats_description,
    hero_left_button,
    strapiUrl = "http://localhost:1337",
  } = props;

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  const rawHeroImg = getMediaUrl(hero_image);
  const finalHeroImg = rawHeroImg
    ? rawHeroImg.startsWith("/")
      ? `${strapiUrl}${rawHeroImg}`
      : rawHeroImg
    : null;

  const rawRightImg = getMediaUrl(hero_box_right_image);
  const finalRightImg = rawRightImg
    ? rawRightImg.startsWith("/")
      ? `${strapiUrl}${rawRightImg}`
      : rawRightImg
    : null;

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
          className="relative md:col-span-2 md:row-span-2 rounded-3xl overflow-hidden group bg-gray-100 min-h-100 md:min-h-auto"
        >
          <Link href="/referenciak">
            <>
              {finalHeroImg && (
                <Image
                  src={finalHeroImg}
                  alt="Konyhabútor inspiráció"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105 z-0"
                  unoptimized={true}
                />
              )}
            </>

            <div className="absolute inset-0 z-20 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex flex-col justify-end p-8 md:p-12">
              <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 leading-tight">
                {hero_title}
              </h1>
              <p className="text-gray-200 text-lg md:text-xl max-w-md mb-8">
                {hero_box_left_text}
              </p>
              <div>
                <span className="inline-flex items-center gap-2 bg-white text-gray-900 px-6 py-3 rounded-full font-medium transition-all duration-300 hover:bg-[#B5A490] hover:text-white hover:scale-105 shadow-md">
                  {hero_left_button} <ArrowRight size={20} />
                </span>
              </div>
            </div>
          </Link>
        </motion.div>

        {/* 2. BLOKK: SZÖVEGES DOBOZ */}
        <motion.div
          variants={itemVariants}
          className="relative bg-[#B5A490] rounded-3xl p-8 flex flex-col justify-center items-center text-center text-white min-h-[250px]"
        >
          <Link href="/rolunk">
            <div className="relative z-20 flex flex-col justify-end p-8 md:p-12 hover:scale-105 duration-700 transition-all">
              <span className="text-6xl font-bold mb-2">{stats_number}</span>
              <span className="text-xl font-light opacity-90">
                {stats_text}
              </span>
              <div className="w-50 h-1 bg-white/30 mt-6 mb-2 rounded-full"></div>
              <p className="text-xl opacity-80 max-w-[200px]">
                {stats_description}
              </p>
            </div>
          </Link>
        </motion.div>

        {/* 3. BLOKK: KIS KÉP - Most már dinamikus! */}
        <motion.div
          variants={itemVariants}
          className="relative rounded-3xl overflow-hidden min-h-[250px] group bg-gray-100"
        >
          {finalRightImg && (
            <Image
              src={finalRightImg}
              alt="Irodabútor részlet"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110 z-0"
              unoptimized={true}
            />
          )}
          <Link href="/referenciak" className="absolute inset-0 z-10"></Link>

          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <Link
              href="/referenciak"
              className="text-white backdrop-blur-sm font-medium text-lg border border-white/50 px-6 py-2 rounded-full"
            >
              Részletek
            </Link>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
