"use client";

import { motion } from "framer-motion";
import { Phone, ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export interface StrapiMediaData {
  attributes?: { url: string };
  url?: string;
}

export interface StrapiMedia {
  data?: StrapiMediaData | StrapiMediaData[];
  url?: string;
}

export interface ContactPageAttributes {
  contact_title?: string;
  contact_description?: string;
  contact_image1?: StrapiMedia;
  contact_image2?: StrapiMedia;
  strapiUrl?: string;
}

function getMediaUrl(media?: StrapiMedia | null): string | null {
  if (!media) return null;
  if (typeof media.url === "string" && media.url) return media.url;
  const data = Array.isArray(media.data) ? media.data[0] : media.data;
  if (!data) return null;
  return data.attributes?.url || data.url || null;
}

export default function ContactSection(props: ContactPageAttributes) {
  const {
    contact_title,
    contact_description,
    contact_image1,
    contact_image2,
    strapiUrl = "http://localhost:1337",
  } = props;

  const rawContact1Img = getMediaUrl(contact_image1);
  const finalContact1Img = rawContact1Img
    ? rawContact1Img.startsWith("/")
      ? `${strapiUrl}${rawContact1Img}`
      : rawContact1Img
    : null;

  const rawContact2Img = getMediaUrl(contact_image2);
  const finalContact2Img = rawContact2Img
    ? rawContact2Img.startsWith("/")
      ? `${strapiUrl}${rawContact2Img}`
      : rawContact2Img
    : null;

  return (
    // A szekció háttere és a túlcsordulás elrejtése
    <section className="bg-[#f9f9f9] py-24 overflow-hidden relative">
      <div className="w-full relative">
        <div className="flex flex-col lg:flex-row items-center justify-between w-full gap-12 lg:gap-0">
          {/* --- BAL OLDALI KÉP --- */}
          <motion.div
            initial={{ opacity: 0, x: -100 }} // Messzebbről úszik be
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true, margin: "-100px" }}
            className="hidden lg:block lg:w-[20%] h-[350px] xl:h-[450px] relative rounded-br-[100px] overflow-hidden shadow-2xl z-10"
          >
            {finalContact1Img && (
              <Image
                src={finalContact1Img}
                alt="Bútor részlet bal"
                fill
                className="object-cover"
              />
            )}

            <div className="absolute inset-0 bg-black/10 mix-blend-overlay"></div>
          </motion.div>

          <div className="flex-1 text-center max-w-2xl mx-auto px-6 lg:px-12 z-20 relative gap-8 flex flex-col items-center">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-3xl md:text-5xl font-medium text-gray-900 leading-tight"
            >
              {contact_title}
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="space-y-6 text-gray-700 font-light text-lg leading-relaxed"
            >
              {contact_description}
            </motion.p>

            {/* Gombok */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
              className="flex flex-wrap items-center justify-center gap-8"
            >
              <Link
                href="/kapcsolat"
                className="flex items-center gap-2 px-6 py-2.5 rounded-full border border-gray-900 hover:border-[#b5a490] text-gray-900 hover:bg-[#b5a490] hover:text-white transition-all *:group"
              >
                Kapcsolat{" "}
                <ArrowRight
                  size={20}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </Link>

              <a
                href="tel:+3666424102"
                className="flex items-center gap-2 px-6 py-2.5 text-gray-900 hover:text-[#b5a490] transition-all *:group"
              >
                <div className="bg-white border hover:border-[#b5a490] p-3 rounded-full hover:text-[#b5a490] transition-colors">
                  <Phone size={24} />
                </div>
                +36 20 366 9687
              </a>
            </motion.div>
          </div>

          {/* --- JOBB OLDALI KÉP --- */}
          <motion.div
            initial={{ opacity: 0, x: 100 }} // Messzebbről úszik be jobbról
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true, margin: "-100px" }}
            className="hidden lg:block lg:w-[20%] h-[350px] xl:h-[450px] relative overflow-hidden shadow-2xl z-10"
          >
            {finalContact2Img && (
              <Image
                src={finalContact2Img}
                alt="Bútor részlet jobb"
                fill
                className="object-cover"
                unoptimized={true}
              />
            )}
            <div className="absolute inset-0 bg-black/10 mix-blend-overlay"></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
