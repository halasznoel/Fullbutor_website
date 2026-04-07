"use client"; // Jelezzük a Next.js-nek, hogy ez egy kliensoldali komponens (szükséges a Framer Motion animációkhoz)

import { motion, Variants } from "framer-motion"; // Animációs könyvtár importálása
import { Award, Hammer, Users, Leaf, Clock, ShieldCheck, Handshake } from "lucide-react"; // Ikonkészlet importálása

export default function Rolunk() {
  
  // --- ANIMÁCIÓS BEÁLLÍTÁSOK (Variants) ---
  
  // A szülő konténer animációs beállításai
  const containerVariants: Variants = {
    hidden: { opacity: 0 }, // Kezdeti állapot: teljesen átlátszó
    show: {
      opacity: 1, // Végállapot: látható
      transition: { 
        staggerChildren: 0.15 // Varázslat: a gyerek elemek (itemek) 0.15 mp-es eltolással indulnak el egymás után
      }
    }
  };

  // Az egyes kártyák/elemek animációs beállításai
  const itemVariants = {
    hidden: { opacity: 0, y: 20 }, // Kezdetben láthatatlan és 20 pixellel lejjebb van
    show: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.6, ease: "easeOut" } // 0.6 mp alatt finoman beúszik a helyére
    }
  };

  return (
    // Fő szekció: semleges világosszürke háttér, függőleges margó (py-24), minimum képernyőmagasság
    <section className="bg-neutral-50 py-24 min-h-screen">
      
      {/* Tartalmi konténer: maximum szélesség korlátozva, középre igazítva (mx-auto), oldalsó paddinggal */}
      <div className="max-w-6xl mx-auto px-6">

        {/* --- FEJLÉC RÉSZ --- */}
        {/* mx-auto és text-center: a szövegdoboz és a szöveg is középre kerül */}
        <div className="mb-16 md:mb-16 max-w-3xl mx-auto text-center">
          {/* Animált főcím: tracking-tight a modernebb, szűkebb betűközért */}
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-6xl font-light text-gray-900 mb-6 mt-6 tracking-tight"
          >
            Ahol a fa <br /> <span className="text-[#B5A490]">életre kel.</span>
          </motion.h1>

          {/* Animált bevezető szöveg: 0.2 mp-es késleltetéssel indul a cím után */}
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-neutral-600 font-light leading-relaxed"
          >
            A Full Bútor Kft. nem csupán egy asztalosüzem. Szenvedélyünk, hogy az Ön elképzeléseit centiméterre pontos, prémium minőségű valósággá formáljuk.
          </motion.p>
        </div>

        {/* --- BENTO GRID RÁCSSZERKEZET --- */}
        <motion.div 
          variants={containerVariants} // Hozzárendeljük a fenti stagger animációt
          initial="hidden" // Honnan induljon
          whileInView="show" // Akkor indul el, amikor a felhasználó odagörget
          viewport={{ once: true, margin: "-100px" }} // Csak egyszer fut le, 100px-el azelőtt, hogy beérne a képbe
          
          /* GRID LOGIKA: 
             - grid-cols-1: Mobilon 1 oszlop
             - md:grid-cols-3: Tableten 3 oszlop
             - lg:grid-cols-4: Monitoron 4 oszlop
             - auto-rows-auto: Mobilon a tartalomhoz igazodik a magasság (nem lóg ki a szöveg)
             - md:auto-rows-[minmax(280px,auto)]: Monitoron min. 280px magasak a sorok, de nőhetnek, ha kell
          */
          className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 auto-rows-auto md:auto-rows-[minmax(280px,auto)]"
        >
          
          {/* 1. Doboz: Történetünk (Nagyobb súlyú elem) */}
          <motion.div 
            variants={itemVariants as any}
            /* md:col-span-2: Két oszlopnyi széles | md:row-span-2: Két sornyi magas */
            className="md:col-span-2 lg:col-span-2 md:row-span-2 bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-neutral-100 flex flex-col justify-between group hover:shadow-md transition-shadow"
          >
            <div>
              {/* Ikon konténer: sötét háttér, kerekített, hoverre finoman megnő */}
              <div className="w-12 h-12 bg-neutral-900 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-105 transition-transform">
                <Hammer className="text-white" size={24} />
              </div>
              <h2 className="text-3xl font-bold text-neutral-900 mb-4">Történetünk</h2>
              <p className="text-neutral-600 leading-relaxed font-light">
                [Beillesztendő: Ide jön a hosszabb cégtörténet. Mikor alakult a cég? Mi volt az eredeti motiváció? Hogyan nőtte ki magát a jelenlegi méretére? Pl. "Minden egy kis műhelyben kezdődött [Év]-ben, egyetlen gyaluval és rengeteg elhivatottsággal..."]
              </p>
            </div>
            {/* Alsó rész: elválasztó vonallal és dekoratív dátummal */}
            <div className="mt-8 pt-8 border-t border-neutral-300">
              <p className="text-sm font-bold tracking-widest text-neutral-400 uppercase">
                Alapítva: [ALAPÍTÁS ÉVE]
              </p>
            </div>
          </motion.div>

          {/* 2. Doboz: Statisztika (Sötét kiemelt doboz) */}
          <motion.div 
            variants={itemVariants as any}
            className="bg-[#111111] rounded-3xl p-8 shadow-sm flex flex-col justify-center text-white"
          >
            <Clock className="text-neutral-400 mb-4" size={28} />
            <h3 className="text-4xl md:text-5xl font-black mb-2">25+</h3>
            <p className="text-neutral-400 font-medium">Év szakmai tapasztalat</p>
          </motion.div>

          {/* 3. Doboz: Környezettudatosság (Fehér alapú, zöld ikonnal) */}
          <motion.div 
            variants={itemVariants as any}
            className="bg-white rounded-3xl p-8 shadow-sm border border-neutral-100 flex flex-col justify-center"
          >
            <Leaf className="text-green-600 mb-4" size={28} />
            <h3 className="text-xl font-bold text-neutral-900 mb-2">Fenntarthatóság</h3>
            <p className="text-sm text-neutral-500 font-light">
              [Beillesztendő: Pl. "Minden legyártott bútor után odafigyelünk az ökológiai lábnyomunk minimalizálására."]
            </p>
          </motion.div>

          {/* 4. Doboz: Személyes Jelenlét (Hoverre animált ikonnal) */}
          <motion.div 
            variants={itemVariants as any}
            className="bg-white rounded-3xl p-8 shadow-sm border border-neutral-100 flex flex-col justify-center group"
          >
            {/* group-hover:scale-110: ha a doboz fölé érsz, az ikon megnő */}
            <ShieldCheck className="text-[#B5A490] mb-4 group-hover:scale-110 transition-transform" size={28} />
            <h3 className="text-xl font-bold text-neutral-900 mb-2">Személyes Jelenlét</h3>
            <p className="text-sm text-neutral-500 font-light leading-relaxed">
                [Beillesztendő: Pl. "Minden ügyfelünkkel személyesen találkozunk, hogy megértsük az egyedi igényeiket és elképzeléseiket."]
            </p>
          </motion.div>

          {/* 5. Doboz: Szakértői Hálózat (Hoverre elforduló ikonnal) */}
          <motion.div 
            variants={itemVariants as any}
            className="bg-white rounded-3xl p-8 shadow-sm border border-neutral-100 flex flex-col justify-center group"
          >
            {/* group-hover:rotate-6: ha a doboz fölé érsz, az ikon kicsit elfordul */}
            <Handshake className="text-neutral-900 mb-4 group-hover:rotate-6 transition-transform" size={28} />
            <h3 className="text-xl font-bold text-neutral-900 mb-2">Szakértői Hálózat</h3>
            <p className="text-sm text-neutral-500 font-light leading-relaxed">
                [Beillesztendő: Pl. "Széles körű iparági kapcsolatokkal rendelkezünk, hogy a legjobb anyagokat és szolgáltatásokat biztosítsuk ügyfeleinknek."]
            </p>
          </motion.div>

          {/* 6. Doboz: Minőség / Garancia (Vízszintes kiemelt sáv) 
              lg:col-span-4: Teljes szélességet kitölti nagy képernyőn a szimmetria miatt
          */}
          <motion.div 
            variants={itemVariants as any}
            className="md:col-span-3 lg:col-span-4 bg-[#b49b80]/10 rounded-3xl p-8 shadow-sm border border-[#b49b80]/20 flex flex-col md:flex-row items-start md:items-center gap-6"
          >
            {/* Ikon konténer: arany-bézs háttérrel */}
            <div className="bg-[#b49b80] p-4 rounded-full shrink-0">
              <Award className="text-white" size={24} />
            </div>
            <div>
              <h3 className="text-xl font-bold text-neutral-900 mb-2">Prémium Minőség</h3>
              {/* max-w-4xl: ne nyúljon el a szöveg túl hosszan, olvasható maradjon */}
              <p className="text-neutral-600 font-light text-sm max-w-4xl">
                [Beillesztendő: Pl. "Kizárólag válogatott, fenntartható forrásból származó alapanyagokkal és a legmodernebb CNC technológiával dolgozunk."]
              </p>
            </div>
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
}