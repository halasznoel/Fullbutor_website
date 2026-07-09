"use client";

import Link from "next/link";
import { Facebook } from "lucide-react";
import { Phone } from "lucide-react";
import Image from "next/image";


// Strapi adatstruktúra interfész
interface FooterProps {
  data?: {
    company_name?: string;
    description?: string;
    menu_links?: Array<{ id: number; label: string; href: string }>;
    info_links?: Array<{ id: number; label: string; href: string }>;
    social_links?: {
      facebook?: string;
    };
    copyright_text?: string;
  };
  services?: any[]; // Ez javítja ki a hibát
  strapiUrl?: string; // Ezt is passzolod a page.tsx-ben
}

export default function Footer({ data }: FooterProps) {

  return (
    <footer className="bg-[#111111] text-white pt-20 pb-10 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        
        {/* Felső rész: Logó és Menü oszlopok */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          
          {/* 1. Oszlop: Logó */}
          <div className="sm:col-span-1 select-none">
            <Link href="/" className="inline-block mb-6">
              <Image 
                src="/logo.jpg" 
                alt={data?.company_name || "Full Bútor Kft."} 
                width={180}
                height={60} 
                className="object-contain"
                priority
              />
           </Link>
          </div>

          {/* 2. Oszlop: Menü (Bal fele) */}
          <div className="select-none">
            <h4 className="text-xs font-bold tracking-[0.2em] mb-8 text-gray-400 uppercase">Menü</h4>
            <ul className="space-y-4 text-[15px] font-medium">
              <li><Link href="/rolunk" className="hover:text-gray-400 transition-colors">Rólunk</Link></li>
              <li><Link href="/szolgaltatasok" className="hover:text-gray-400 transition-colors">Szolgáltatások</Link></li>
              <li><Link href="/referenciak" className="hover:text-gray-400 transition-colors">Referenciák</Link></li>
            </ul>
          </div>

          {/* 4. Oszlop: Információk */}
          <div className="select-none">
            <h4 className="text-xs font-bold tracking-[0.2em] mb-8 text-gray-400 uppercase">Információk</h4>
            <ul className="space-y-4 text-[15px] font-medium">
              <li><Link href="/adatvedelem" className="hover:text-gray-400 transition-colors">Adatvédelmi tájékoztató</Link></li>
              <li><Link href="/impresszum" className="hover:text-gray-400 transition-colors">Impresszum</Link></li>
              <li><Link href="/aszf" className="hover:text-gray-400 transition-colors">Általános Szerződési Feltételek</Link></li>
            </ul>
          </div>

          {/* 5. Oszlop: Közösségi média */}
          <div className="space-y-6">
            <h4 className="text-xs font-bold tracking-[0.2em] mb-8 text-gray-400 uppercase select-none">Elérhetőségek</h4>
            <Link href="https://www.facebook.com/kft.fullbutor" target="_blank" className="flex items-center gap-3 group text-xs font-bold tracking-widest uppercase select-none">
              <Facebook size={18} className="hover:text-gray-400 text-white group-hover:text-gray-400" /> FACEBOOK
            </Link>
            <Link href="tel:+36301234567" className="flex items-center gap-3 group text-xs font-bold tracking-widest uppercase">
              <Phone size={18} target="_blank" className="text-white group-hover:text-gray-400" /> +36 20 366 9687
            </Link>
          </div>
        </div>

        {/* Alsó sor: Copyright és Extrák */}
        <div className="pt-10 flex justify-center items-center select-none">
          {/* Copyright szöveg */}
          <p className="text-[13px] text-white font-medium text-center">
            © {new Date().getFullYear()}. {data?.company_name || "Full Bútor Kft."} Minden jog fenntartva.
          </p>
        </div>
      </div>
    </footer>
  );
}