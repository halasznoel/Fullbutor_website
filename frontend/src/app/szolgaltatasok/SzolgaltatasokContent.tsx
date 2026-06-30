"use client";

import { motion, Variants } from "framer-motion";
import Link from "next/link";
import { 
  Compass, 
  Layers, 
  Hammer, 
  CheckCircle, 
  Maximize, 
  UserCheck, 
  Calendar, 
  ArrowRight 
} from "lucide-react";

// --- TÍPUSDEFINÍCIÓK A STRAPI ADATOKHOZ ---
interface ProcessStep {
  stepNumber: string;
  title: string;
  description: string;
}

interface Partner {
  name: string;
  logo: {
    url: string;
  };
}

interface ValueProp {
  title: string;
  description: string;
}

interface SzolgaltatasokContentProps {
  strapiUrl?: string;
  title?: string;
  description?: string;
  processSubtitle?: string;
  processTitle?: string;
  processSteps?: ProcessStep[];
  partnersSubtitle?: string;
  partners?: Partner[];
  valuesSubtitle?: string;
  valuesTitle?: string;
  valueProps?: ValueProp[];
  ctaTitle?: string;
  ctaDescription?: string;
  ctaButtonText?: string;
}

export default function SzolgaltatasokContent({ 
  strapiUrl = "",
  title, 
  description,
  processSubtitle,
  processTitle,
  processSteps,
  partnersSubtitle,
  partners,
  valuesSubtitle,
  valuesTitle,
  valueProps,
  ctaTitle,
  ctaDescription,
  ctaButtonText
}: SzolgaltatasokContentProps) {
  
  // --- ANIMÁCIÓS VARIÁNSOK ---
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.12 }
    }
  };

  const logoVariants: Variants = {
    hidden: { opacity: 0, y: 15 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  // --- IKON TÁRAK (Mivel a Strapi nem tárol React ikonokat, itt rendeljük hozzájuk) ---
  const processIcons = [
    <Compass key="compass" className="text-[#B5A490]" size={28} />,
    <Layers key="layers" className="text-[#B5A490]" size={28} />,
    <Hammer key="hammer" className="text-[#B5A490]" size={28} />,
    <CheckCircle key="check" className="text-[#B5A490]" size={28} />
  ];

  const valueIcons = [
    <Maximize key="max" className="text-gray-900" size={24} />,
    <UserCheck key="user" className="text-gray-900" size={24} />,
    <Calendar key="cal" className="text-gray-900" size={24} />
  ];

  // --- FALLBACK (TARTALÉK) ADATOK HA A STRAPI ÜRES LENNE ---
  const defaultSteps = processSteps && processSteps.length > 0 ? processSteps : [
    { stepNumber: "01", title: "Konzultáció & Felmérés", description: "Pontos helyszíni lézeres méretvétel és az Ön egyedi igényeinek részletes átbeszélése." },
    { stepNumber: "02", title: "3D Tervezés", description: "Vizuálisan láthatóvá tesszük a bútort, mielőtt a gyártás elindulna. Nincsenek rejtett költségek." },
    { stepNumber: "03", title: "Milliméterpontos Gyártás", description: "Modern technológia és válogatott prémium alapanyagok találkozása a saját asztalosüzemünkben." },
    { stepNumber: "04", title: "Szakszerű Beépítés", description: "Tiszta, gyors és precíz helyszíni szerelés a saját csapatunk által, kompromisszumok nélkül." }
  ];

  const defaultPartners = partners && partners.length > 0 ? partners : [
    { name: "Blum", logo: { url: "/images/SzolgaltatasokContent/logok/blum.png" } },
    { name: "Egger", logo: { url: "/images/SzolgaltatasokContent/logok/egger.jpg" } },
    { name: "Hettich", logo: { url: "/images/SzolgaltatasokContent/logok/hettich.png" } },
    { name: "Kronospan", logo: { url: "/images/SzolgaltatasokContent/logok/kronospan.png" } }
  ];

  const defaultValueProps = valueProps && valueProps.length > 0 ? valueProps : [
    { title: "Nincs Sablonméret", description: "Minden bútorunk milliméterre pontosan az Ön otthonának adottságaira és stílusára szabva készül." },
    { title: "Közvetlen Kapcsolat", description: "A tulajdonos és az ügyvezető személyesen felügyeli a folyamatokat – nálunk nincs elveszett információ." },
    { title: "Határidő Garancia", description: "Tiszteletben tartjuk az Ön idejét. A gyártási és szerelési határidőket szigorúan betartjuk." }
  ];

  return (
    <section className="bg-neutral-50 pt-32 pb-24 min-h-screen overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* ================= SZEKCIÓ 1: DINAMIKUS FEJLÉC ================= */}
        <div className="mb-20 md:mb-28 max-w-3xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-6xl font-light text-gray-900 mb-6 tracking-tight"
          >
            {title || "Szolgáltatásaink"}
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-neutral-600 font-light leading-relaxed"
          >
            {description || "A tervezéstől a precíz kivitelezésig minden folyamatot kézben tartunk."}
          </motion.p>
        </div>

        {/* ================= SZEKCIÓ 2: ÍGY DOLGOZUNK ================= */}
        <div className="mt-24 mb-28">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-xl font-bold tracking-[0.2em] uppercase text-[#B5A490]">
              {processSubtitle || "Munkafolyamat"}
            </span>
            <h2 className="text-3xl md:text-4xl font-light text-gray-900 mt-2">
              {processTitle || "Az ötlettől a megvalósításig"}
            </h2>
          </motion.div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {defaultSteps.map((item, index) => (
              <motion.div
                key={index}
                variants={itemVariants as any}
                className="bg-white rounded-3xl p-8 shadow-sm border border-neutral-100 flex flex-col justify-between relative group"
              >
                <div>
                  <div className="flex justify-between items-start mb-6">
                    <div className="w-12 h-12 bg-[#B5A490]/10 rounded-2xl flex items-center justify-center">
                      {/* Védjük le, ha több lépést adnak meg a Strapiban, mint ahány ikonunk van */}
                      {processIcons[index % processIcons.length]}
                    </div>
                    <span className="text-4xl font-black text-neutral-100 group-hover:text-[#B5A490]/10 transition-colors select-none">
                      {item.stepNumber}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-neutral-900 mb-3">{item.title}</h3>
                  <p className="text-sm text-neutral-500 font-light leading-relaxed">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* ================= SZEKCIÓ 3: PRÉMIUM ALAPANYAGOK ================= */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-white border border-neutral-100 rounded-3xl p-8 md:p-12 mb-28 shadow-sm text-center"
        >
          <p className="text-md font-bold tracking-[0.2em] uppercase text-neutral-400 mb-8">
            {partnersSubtitle || "Kizárólag piacvezető vasalatokkal és prémium anyagokkal dolgozunk"}
          </p>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center justify-center"
          >
            {defaultPartners.map((partner, index) => {
              // Megállapítjuk az URL-t. Ha lokális (/) akkor nem kell Strapi URL elé.
              const imageUrl = partner.logo.url.startsWith('/') 
                ? partner.logo.url 
                : `${strapiUrl}${partner.logo.url}`;

              return (
                <motion.div 
                  key={index} 
                  variants={logoVariants as any}
                  className="text-2xl font-medium tracking-widest text-neutral-900 py-3 rounded-xl select-none transition-colors"
                >
                  <img src={imageUrl} alt={`${partner.name} logó`} className="mx-auto h-auto max-h-45 object-contain rounded-2xl" />
                </motion.div>
              );
            })}
          </motion.div>
        </motion.div>

        {/* ================= SZEKCIÓ 4: AMIÉRT MINKET VÁLASZTANAK ================= */}
        <div className="mb-28">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="text-xl font-bold tracking-[0.2em] uppercase text-[#B5A490]">
              {valuesSubtitle || "Értékeink"}
            </span>
            <h2 className="text-3xl md:text-4xl font-light text-gray-900 mt-2">
              {valuesTitle || "Miért a Full Bútor Kft.?"}
            </h2>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {defaultValueProps.map((prop, index) => (
              <div key={index} className="flex gap-5 items-start p-4">
                <div className="bg-white p-3 rounded-2xl shadow-sm border border-neutral-100 flex-shrink-0">
                  {valueIcons[index % valueIcons.length]}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-neutral-900 mb-2">{prop.title}</h3>
                  <p className="text-sm text-neutral-500 font-light leading-relaxed">{prop.description}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* ================= SZEKCIÓ 5: CTA ================= */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-[#111111] rounded-[2.5rem] p-8 md:p-16 text-white text-center relative overflow-hidden shadow-xl"
        >
          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-light tracking-tight mb-6">
              {ctaTitle || "Megvan az elképzelés, de nem tudja a megvalósítást?"}
            </h2>
            <p className="text-neutral-400 font-light text-lg mb-10 leading-relaxed">
              {ctaDescription || "Kérjen szakmai konzultációt, és formáljuk közösen valósággá az Ön által megálmodott bútorokat."}
            </p>
            <Link 
              href="/kapcsolat" 
              className="inline-flex items-center gap-3 bg-white text-gray-900 px-8 py-4 rounded-full font-medium text-lg hover:bg-[#B5A490] hover:text-white transition-all hover:shadow-lg group"
            >
              {ctaButtonText || "Kapcsolatfelvétel"}
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-[#B5A490]/10 rounded-full blur-3xl pointer-events-none"></div>
        </motion.div>

      </div>
    </section>
  );
}