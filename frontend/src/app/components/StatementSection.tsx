"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function StatementSection() {
  const targetRef = useRef(null);

  // Görgetés figyelése, kicsit korábban indítjuk és később fejezzük be a simább hatásért
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start 80%", "end 20%"],
  });

  // --- ANIMÁCIÓK ---

  // 1. "a bútorfrontot" (Az ÉRKEZŐ elem)
  // 0-nál (belépéskor) még 200px-re van jobbra és 0 az opacity.
  // 0.5-re (amikor középre érsz) beér 0-ra és teljes színben pompázik.
  const xFront = useTransform(scrollYProgress, [0, 0.5], [-500, 0]);
  const opacityFront = useTransform(scrollYProgress, [0, 0.4], [0, 1]);

  // 2. "a bútor lelkét" (A TÁVOZÓ elem)
  // 0-nál még középen van (0) és látszik (1).
  // 0.5-re (középre érve) kirepül jobbra (1400px) és teljesen eltűnik.
  const xSoul = useTransform(scrollYProgress, [0, 0.5], [0, 800]);
  const opacitySoul = useTransform(scrollYProgress, [0, 0.4], [1, 0]); 
  // Az opacity-t 0.4-nél megállítottam, hogy kicsit hamarabb tűnjön el, mint ahogy kiér a szélre.


  return (
    // Megnöveltem a py-t (padding vertical), hogy legyen elég hely a görgetéshez a sok <br> helyett.
    <section ref={targetRef} className="bg-[#f9f9f9] py-64 px-6 overflow-hidden">
      <div className="max-w-4xl mx-auto text-center space-y-12">
        
        <div className="flex flex-col items-center justify-center">
          <h2 className="text-4xl md:text-6xl font-medium text-gray-900 leading-tight mb-2">
            Nálunk válik
          </h2>
          
          {/* FONTOS VÁLTOZÁS: 
              Ez a doboz mostantól 'relative' és van magassága (h-16).
              Ez lesz az "aréna", ahol a két szöveg helyet cserél.
          */}
          <div className="relative w-full h-16 flex items-center justify-center text-3xl md:text-5xl font-medium">
            
            {/* 1. elem: a bútorfrontot - absolute pozíció, hogy fedésben lehessen */}
            <motion.span
              style={{ x: xFront, opacity: opacityFront }}
              className="absolute z-20 text-gray-900 whitespace-nowrap"
            >
              kézzelfogható minőséggé
            </motion.span>

            {/* 2. elem: a bútor lelkét - absolute pozíció */}
            {/* Itt használjuk a 'colorSoul' színanimációt a 'color' style-ban */}
            <motion.span
              style={{ x: xSoul, opacity: opacitySoul }}
              className="absolute z-10 text-gray-900 whitespace-nowrap"
            >
              a papírra vetett vázlat
            </motion.span>
          </div>
        </div>

        {/* Leírás szekció (ez változatlan) */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="space-y-6 text-gray-600 font-light text-lg max-w-2xl mx-auto leading-relaxed mt-8"
        >
          <p>
            A Full Bútor Kft.-nél hiszünk abban, hogy egy bútor nem csupán használati tárgy, hanem az otthon karakterének meghatározója. Évtizedes tapasztalatunkkal a tervezés első vonalától az utolsó csavarig szakértelemmel kísérjük álmát.
          </p>
        </motion.div>
      </div>
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
    </section>
  );
}