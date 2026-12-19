"use client";

import { MapPin, Phone, Mail, FacebookIcon } from "lucide-react"; // ikonok importálása
import { motion, Variants } from "framer-motion"; // Animáció importálása

export interface adatokComponent {
  szekhely: string;
  telefon: string;
  email: string;
  facebook: string;
}

export interface KapcsolatPageAttributes {
  cim: string;
  leiras: string;
  adatok: adatokComponent | adatokComponent[] | null;
}

export default function KapcsolatContent(props: KapcsolatPageAttributes) {
  const { cim, leiras, adatok } = props;
  const adat = Array.isArray(adatok) ? adatok[0] : adatok;

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  };

  // Az egyes elemek mozgása (lentről fel)
  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <section className="bg-neutral-50 py-24 min-h-screen">
      <motion.div
        className="max-w-6xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="max-w-7xl mx-auto mb-16 text-center select-none">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-6xl font-light text-gray-900 mb-6 tracking-tight"
          >
            {cim}
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-xl text-gray-600 font-light mb-8"
          >
            {leiras}
          </motion.p>
        </div>

        <div className="grid grid-cols-1 px-12 md:grid-cols-2 gap-6 lg:gap-20">
          {/* 1. ELÉRHETŐSÉGEK LISTA */}
          <div className="flex flex-col gap-8">
            {/* Székhely */}
            <a
              href="https://maps.app.goo.gl/EFonAoJRWmkSuZ3C6"
              target="_blank"
              rel="noopener noreferrer"
              className="group"
            >
              <motion.div
                variants={itemVariants}
                className="flex items-start gap-4 select-none"
              >
                <div className="bg-gray-100 p-3 rounded-full text-gray-800">
                  <MapPin
                    size={24}
                    strokeWidth={1.5}
                    className="group-hover:text-gray-400 transition-colors"
                  />
                </div>
                <div>
                  <h3 className="font-medium text-gray-900 group-hover:text-gray-400 transition-colors">
                    Székhely
                  </h3>
                  <p className="text-gray-500 font-light group-hover:text-gray-400 transition-colors">
                    {adat?.szekhely}
                  </p>
                </div>
              </motion.div>
            </a>

            {/* Telefon */}
            <a href="tel:+36203669687" className="group">
              <motion.div
                variants={itemVariants}
                className="flex items-start gap-4 select-none"
              >
                <div className="bg-gray-100 p-3 rounded-full text-gray-800">
                  <Phone
                    size={24}
                    strokeWidth={1.5}
                    className="group-hover:text-gray-400 transition-colors"
                  />
                </div>
                <div>
                  <h3 className="font-medium text-gray-900 group-hover:text-gray-400 transition-colors">
                    Telefon
                  </h3>
                  <p className="text-gray-500 font-light group-hover:text-gray-400 transition-colors">
                    {adat?.telefon}
                  </p>
                </div>
              </motion.div>
            </a>

            {/* Email */}
            <a href="mailto:fullbutorkft@gmail.com" className="group">
              <motion.div
                variants={itemVariants}
                className="flex items-start gap-4"
              >
                <div className="bg-gray-100 p-3 rounded-full text-gray-800">
                  <Mail
                    size={24}
                    strokeWidth={1.5}
                    className="group-hover:text-gray-400 transition-colors"
                  />
                </div>
                <div>
                  <h3 className="font-medium text-gray-900 select-none group-hover:text-gray-400 transition-colors">
                    Email
                  </h3>
                  <p className="text-gray-500 font-light group-hover:text-gray-400 transition-colors">
                    {adat?.email}
                  </p>
                </div>
              </motion.div>
            </a>

            {/* Facebook */}
            <a
              href="https://www.facebook.com/halasz.istvan76"
              target="_blank"
              rel="noopener noreferrer"
              className="group"
            >
              <motion.div
                variants={itemVariants}
                className="flex items-start gap-4 select-none"
              >
                <div className="bg-gray-100 p-3 rounded-full text-gray-800">
                  <FacebookIcon
                    size={24}
                    strokeWidth={1.5}
                    className="group-hover:text-gray-400 transition-colors"
                  />
                </div>
                <div>
                  <h3 className="font-medium text-gray-900 group-hover:text-gray-400 transition-colors">
                    Facebook
                  </h3>
                  <p className="text-gray-500 font-light group-hover:text-gray-400 transition-colors">
                    {adat?.facebook}
                  </p>
                </div>
              </motion.div>
            </a>
          </div>

          {/* 2. TÉRKÉP ANIMÁCIÓJA */}
          <motion.div
            variants={itemVariants}
            className="h-[400px] w-full bg-gray-200 rounded-2xl overflow-hidden shadow-sm"
          >
            <iframe
              title="Full Bútor Kft. térkép"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1999.016543114978!2d20.70320602969141!3d46.497112975002786!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4744389f2408477f%3A0x2dab42aa8798278f!2sKardosk%C3%BAt%2C%20J%C3%B3zsef%20Attila%20u.%2014%2C%205945!5e0!3m2!1shu!2shu!4v1770460345467!5m2!1shu!2shu"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="grayscale hover:grayscale-0 transition-all duration-700"
            ></iframe>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
