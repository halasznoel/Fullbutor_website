"use client";

import Link from "next/link";
import { Facebook, Phone, Mail } from "lucide-react";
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
  services?: any[];
  strapiUrl?: string;
}

const navLinks = [
  { name: "Adatvédelmi tájékoztató", href: "/adatvedelmi-tajekoztato" },
  { name: "Impresszum", href: "/impresszum" },
];

export default function Footer({ data }: FooterProps) {
  return (
    <footer className="bg-[#111111] text-white pt-20 pb-10 px-8 md:px-12 text-center md:text-start">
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
            <h4 className="text-xl md:text-lg font-bold tracking-[0.2em] mb-8 text-gray-400 uppercase">
              Menü
            </h4>
            <ul className="space-y-4 text-lg md:text-[15px] font-medium">
              <li>
                <Link
                  href="/rolunk"
                  className="hover:text-gray-400 transition-colors"
                >
                  Rólunk
                </Link>
              </li>
              <li>
                <Link
                  href="/szolgaltatasok"
                  className="hover:text-gray-400 transition-colors"
                >
                  Szolgáltatások
                </Link>
              </li>
              <li>
                <Link
                  href="/referenciak"
                  className="hover:text-gray-400 transition-colors"
                >
                  Referenciák
                </Link>
              </li>
            </ul>
          </div>

          {/* 4. Oszlop: Információk */}
          <div className="select-none">
            <h4 className="text-xl md:text-lg font-bold tracking-[0.2em] mb-8 text-gray-400 uppercase">
              Információk
            </h4>
            <ul className="space-y-4 text-lg md:text-[15px] font-medium">
              <li>
                <Link
                  href="/adatvedelmi-tajekoztato"
                  className="hover:text-gray-400 transition-colors"
                >
                  Adatvédelmi tájékoztató
                </Link>
              </li>
              <li>
                <Link
                  href="/impresszum"
                  className="hover:text-gray-400 transition-colors"
                >
                  Impresszum
                </Link>
              </li>
            </ul>
          </div>

          {/* 5. Oszlop: Közösségi média */}
          <div className="select-none flex flex-col items-center md:items-start">
            <h4 className="text-xl md:text-lg font-bold tracking-[0.2em] mb-8 text-gray-400 uppercase">
              Elérhetőségek
            </h4>
            <ul className="space-y-4 text-lg md:text-[15px] font-medium">
              <li>
                <Link
                  href="https://www.facebook.com/halasz.istvan76"
                  target="_blank"
                  className="flex hover:text-gray-400 items-center gap-2 group select-none transition-colors justify-center md:justify-start"
                >
                  <Facebook
                    size={18}
                    className="hover:text-gray-400 text-white group-hover:text-gray-400 transition-colors"
                  />
                  Facebook
                </Link>
              </li>
              <li>
                <Link
                  href="tel:+36203669687"
                  className="flex hover:text-gray-400 items-center gap-2 group uppercase select-none transition-colors justify-center md:justify-start"
                >
                  <Phone
                    size={18}
                    target="_blank"
                    className="hover:text-gray-400 text-white group-hover:text-gray-400 transition-colors"
                  />{" "}
                  +36 20 366 9687
                </Link>
              </li>
              <li>
                <Link
                  href="mailto:fullbutorkft@gmail.com"
                  className="flex hover:text-gray-400 items-center gap-2 group select-none transition-colors justify-center md:justify-start"
                >
                  <Mail
                    size={18}
                    target="_blank"
                    className="text-white group-hover:text-gray-400 transition-colors"
                  />{" "}
                  fullbutorkft@gmail.com
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Alsó sor: Copyright és Extrák */}
        <div className="flex justify-center items-center select-none">
          {/* Copyright szöveg */}
          <p className="text-md text-white font-medium text-center">
            Weboldal készítés és karbantartás -{" "}
            <a
              href="https://halasznoel.netlify.app/"
              target="_blank"
              className="text-[#b5a490] hover:text-white transition-colors"
            >
              Halász Noel ev.
            </a>
          </p>
        </div>

        {/* Alsó sor: Copyright és Extrák */}
        <div className="pt-10 flex justify-center items-center select-none">
          {/* Copyright szöveg */}
          <p className="text-md text-white font-medium text-center">
            © {new Date().getFullYear()}.{" "}
            {data?.company_name || "Full Bútor Kft."} Minden jog fenntartva.
          </p>
        </div>
      </div>
    </footer>
  );
}
