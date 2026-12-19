"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export interface StrapiMediaData {
  attributes?: { url: string };
  url?: string;
}

export interface StrapiMedia {
  data?: StrapiMediaData | StrapiMediaData[];
  url?: string;
}

export interface ShowcaseSectionAttributes {
  left_image?: StrapiMedia;
  center_image?: StrapiMedia;
  right_image?: StrapiMedia;
  strapiUrl?: string;
}

function getMediaUrl(media?: StrapiMedia | null): string | null {
  if (!media) return null;
  if (typeof media.url === "string" && media.url) return media.url;
  const data = Array.isArray(media.data) ? media.data[0] : media.data;
  if (!data) return null;
  return data.attributes?.url || data.url || null;
}

export default function ShowcaseSection(props: ShowcaseSectionAttributes) {
  const {
    left_image,
    center_image,
    right_image,
    strapiUrl = "http://localhost:1337",
  } = props;

  const targetRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start end", "center center"], // Akkor indul, ha a teteje beér, és befejeződik, ha a közepére érünk
  });

  const xLeft = useTransform(scrollYProgress, [0, 1], [0, -500]);
  const xRight = useTransform(scrollYProgress, [0, 1], [0, 500]);
  const scaleMiddle = useTransform(scrollYProgress, [0, 1], [0.8, 1]);

  const rawLeftImg = getMediaUrl(left_image);
  const finalLeftImg = rawLeftImg
    ? rawLeftImg.startsWith("/")
      ? `${strapiUrl}${rawLeftImg}`
      : rawLeftImg
    : null;

  const rawCenterImg = getMediaUrl(center_image);
  const finalCenterImg = rawCenterImg
    ? rawCenterImg.startsWith("/")
      ? `${strapiUrl}${rawCenterImg}`
      : rawCenterImg
    : null;

  const rawRightImg = getMediaUrl(right_image);
  const finalRightImg = rawRightImg
    ? rawRightImg.startsWith("/")
      ? `${strapiUrl}${rawRightImg}`
      : rawRightImg
    : null;

  return (
    <section className="py-24 px-6">
      <div
        ref={targetRef}
        className="relative max-w-6xl mx-auto h-[600px] flex items-center justify-center"
      >
        {finalLeftImg && (
          <motion.img
            src={finalLeftImg}
            alt="Középső bútor"
            className="absolute z-10 w-[600px] h-[800px] object-cover rounded-xl shadow-2xl"
            style={{ scale: scaleMiddle }}
          />
        )}

        {finalCenterImg && (
          <motion.img
            src={finalCenterImg}
            alt="Bal oldali bútor"
            className="absolute z-20 w-[600px] h-[500px] mt-30 object-cover rounded-xl shadow-lg"
            style={{ x: xLeft }}
          />
        )}

        {finalRightImg && (
          <motion.img
            src={finalRightImg}
            alt="Jobb oldali bútor"
            className="absolute z-20 w-[500px] h-[400px] -mt-18 object-cover rounded-xl shadow-lg"
            style={{ x: xRight }}
          />
        )}
      </div>
    </section>
  );
}
