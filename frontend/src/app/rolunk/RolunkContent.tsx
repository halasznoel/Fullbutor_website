"use client";

import { motion, Variants } from "framer-motion";
import StrapiIcon from "../components/StrapiIcon";
import { Award, Hammer, Clock} from "lucide-react";


export interface StoryComponent {
  id: number;
  title: string;
  description: string;
  foundedText: string;
}

export interface ExperienceStatComponent {
  id: number;
  number: string;
  title: string;
  iconName: string;
}

export interface ValueCardComponent {
  id: number;
  title: string;
  description: string;
  iconName: string;
}

export interface RolunkPageAttributes {
  title: string;
  description: string;
  qualityTitle: string;
  qualityDescription: string;
  story: StoryComponent | null;
  experienceStat: ExperienceStatComponent | null;
  valueCards: ValueCardComponent[];
}

const iconColors: Record<string, string> = {
    Leaf: "text-green-600",
    CircleUser: "text-blue-500",
    Hammer: "text-amber-700",
    Clock: "text-neutral-500",
    Award: "text-purple-600",
}



export default function Rolunk(props: RolunkPageAttributes) {
  const { title, description, story, experienceStat, valueCards, qualityTitle, qualityDescription } = props;

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    show: { 
      opacity: 1, y: 0, 
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  return (
    <section className="bg-neutral-50 py-24 min-h-screen">
      <div className="max-w-6xl mx-auto px-6">

        {/* --- FEJLÉC RÉSZ --- */}
        <div className="mb-16 md:mb-16 max-w-3xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-6xl font-light text-gray-900 mb-6 mt-6 tracking-tight"
          >
            {title}
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-neutral-600 font-light leading-relaxed"
          >
            {description}
          </motion.p>
        </div>

        {/* --- BENTO GRID RÁCSSZERKEZET --- */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 auto-rows-auto md:auto-rows-[minmax(280px,auto)]"
        >
          {/* 1. FIX KÁRTYA: Történetünk */}
          {story && (
            <motion.div
              className="md:col-span-2 lg:col-span-2 md:row-span-2 bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-neutral-100 flex flex-col justify-between group"
              variants={itemVariants}
            >
              <div>
                <div className="w-12 h-12 bg-neutral-900 rounded-2xl flex items-center justify-center mb-8 transition-transform">
                  <Hammer className="text-white" size={24} />
                </div>
                <h2 className="text-3xl font-bold text-neutral-900 mb-4">{story.title}</h2>
                <p className="text-neutral-600 leading-relaxed font-light">
                  {story.description}
                </p>
              </div>
              <div className="mt-8 pt-8 border-t border-neutral-300">
                <p className="text-sm font-bold tracking-widest text-neutral-400 uppercase">
                  {story.foundedText}
                </p>
              </div>
            </motion.div>
          )}

          {/* 2. FIX KÁRTYA: 25+ Év */}
          {experienceStat && (
            <motion.div
              className="bg-[#111111] rounded-3xl p-8 shadow-sm flex flex-col justify-center text-white"
              variants={itemVariants}
            >
              <Clock className="text-neutral-400 mb-4" size={28} />
              <h3 className="text-4xl md:text-5xl font-black mb-2">{experienceStat.number}</h3>
              <p className="text-neutral-400 font-medium">{experienceStat.title}</p>
            </motion.div>
          )}

          {/* 3. DINAMIKUS KÁRTYÁK: .map() */}
          {valueCards?.map((card, index) => {
            const currentIconColor = iconColors[card.iconName || ""] || "text-neutral-600";
          
            return (
              <motion.div 
                key={card.id || index}
                className="bg-white rounded-3xl p-8 shadow-sm border border-neutral-100 flex flex-col justify-center"
                variants={itemVariants}
              >
                <StrapiIcon 
                  name={card.iconName}
                  className={`${currentIconColor} mb-4`}
                  size={28}
                />
                <h3 className="text-xl font-bold text-neutral-900 mb-2">
                  {card.title}
                </h3>
                <p className="text-sm text-neutral-500 font-light">
                  {card.description}
                </p>
              </motion.div>
            );
          })}

          {/* 4. FIX KÁRTYA: Prémium Minőség (Legalsó, elnyújtott) */}
          <motion.div 
            className="md:col-span-3 lg:col-span-4 bg-[#b49b80]/10 rounded-3xl p-8 shadow-sm border border-[#b49b80]/20 flex flex-col md:flex-row items-start md:items-center gap-6"
            variants={itemVariants}
          >
            <div className="bg-[#b49b80] p-4 rounded-full shrink-0">
              <Award className="text-white" size={24} />
            </div>
            <div>
              <h3 className="text-xl font-bold text-neutral-900 mb-2">
                {qualityTitle}
              </h3>
              <p className="text-neutral-600 font-light text-sm max-w-4xl">
                {qualityDescription}
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}