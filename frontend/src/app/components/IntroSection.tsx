"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { User, Layers, Phone } from "lucide-react";

export default function IntroSection() {
    const targetRef = useRef(null);
  
  // A görgetés folyamatának lekérése a célpontunkhoz képest
    const { scrollYProgress } = useScroll({
        target: targetRef,
        offset: ["start end", "center center"] // Akkor indul, ha a teteje beér, és befejeződik, ha a közepére érünk
    });

    // Átalakítjuk a 0-1 közötti görgetést pixel (X) mozgássá
    // A felső sor -200 pixelről indul, és 0-ra érkezik
    const xLeft = useTransform(scrollYProgress, [0, 1], [-200, 0]); 
  
    // Az alsó sor +200 pixelről indul, és 0-ra érkezik
    const xRight = useTransform(scrollYProgress, [0, 1], [200, 0]);

  return (
    // Egy nagyon világos szürke háttér, hogy elkülönüljön a tiszta fehér részektől
    <section ref={targetRef} className="bg-[#f9f9f9] py-24 px-6">
      <div className="max-w-4xl mx-auto text-center space-y-8">
        
        {/* Kis felirat felül */}
        <h3 className="text-sm font-semibold text-[#b5a490] uppercase tracking-widest">
          Full Bútor Kft.
        </h3>

        {/* Főcím */}
        <motion.h2 style={{x: xLeft}} className="text-3xl md:text-5xl font-medium text-gray-900 leading-tight">
              Minőségi egyedi bútorok
        </motion.h2>
        <motion.h2 style={{x: xRight}} className="text-3xl md:text-5xl font-medium text-gray-900 leading-tight">
              kompromisszumok nélkül
        </motion.h2>

        {/* Szöveges leírás */}
        <div className="space-y-6 text-gray-700 font-light text-lg leading-relaxed">
          <p>
            Legyen Ön otthonteremtő vagy felújító vásárló, aki tökéletes minőséget keres, 
            vagy megbecsült partnerünk, aki a legújabb trendek után kutat, szeretettel várjuk, 
            hogy betekintést nyerjen a Full Bútor Kft. munkáiba.
          </p>
          <p>
            Sokéves tapasztalattal a hátunk mögött vállaljuk konyhabútorok, beépített szekrények, 
            irodabútorok és egyéb egyedi elképzelések teljes körű tervezését és kivitelezését.
          </p>
        </div>

        {/* Gombok */}
        <div className="flex flex-wrap justify-center gap-4 pt-8">
          <Link 
            href="/rolunk" 
            className="flex items-center gap-2 px-6 py-2.5 rounded-full border border-gray-900 hover:border-[#b5a490] text-gray-900 hover:bg-[#b5a490] hover:text-white transition-all"
          >
            <User size={18} strokeWidth={1.5} />
            Rólunk
          </Link>
          
          <Link 
            href="/szolgaltatasok" 
            className="flex items-center gap-2 px-6 py-2.5 rounded-full border border-gray-900 hover:border-[#b5a490] text-gray-900 hover:bg-[#b5a490] hover:text-white transition-all"
          >
            <Layers size={18} strokeWidth={1.5} />
            Szolgáltatások
          </Link>

          <Link 
            href="/kapcsolat" 
            className="flex items-center gap-2 px-6 py-2.5 rounded-full border border-gray-900 hover:border-[#b5a490] text-gray-900 hover:bg-[#b5a490] hover:text-white transition-all"
          >
            <Phone size={18} strokeWidth={1.5} />
            Kapcsolat
          </Link>
        </div>

      </div>
    </section>
  );
}