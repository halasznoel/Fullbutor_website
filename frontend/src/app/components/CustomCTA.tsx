// src/app/components/CustomCTA.tsx
"use client"; // <--- EZ A LEGFONTOSABB SOR! Ezzel engedélyezzük a Framer Motiont

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react"; // Importáljuk a hiányzó nyíl ikont is

export default function CustomCTA() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="bg-[#111111] rounded-[2.5rem] p-8 md:p-16 text-white text-center relative overflow-hidden shadow-xl select-none"
    >
      <div className="relative z-10 max-w-2xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-light tracking-tight mb-6">
          Megvan az elképzelés, de nem tudja a megvalósítást?
        </h2>
        <p className="text-neutral-400 font-light text-lg mb-10 leading-relaxed">
          Kérjen szakmai konzultációt, és formáljuk közösen valósággá az Ön által megálmodott bútorokat.
        </p>
        <Link 
          href="/kapcsolat" 
          className="inline-flex items-center gap-3 bg-white text-gray-900 px-8 py-4 rounded-full font-medium text-lg hover:bg-[#B5A490] hover:text-white transition-all hover:shadow-lg group"
        >
          Kapcsolatfelvétel
          <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
      <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-[#B5A490]/10 rounded-full blur-3xl pointer-events-none"></div>
    </motion.div>
  );
}