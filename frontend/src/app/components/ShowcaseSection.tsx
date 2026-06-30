"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function ShowcaseSection() {
    const targetRef = useRef(null);

    const { scrollYProgress } = useScroll({
        target: targetRef,
        offset: ["start end", "center center"] // Akkor indul, ha a teteje beér, és befejeződik, ha a közepére érünk
    });

    const xLeft = useTransform(scrollYProgress, [0, 1], [0, -500]); 
    const xRight = useTransform(scrollYProgress, [0, 1], [0, 500]); 
    const scaleMiddle = useTransform(scrollYProgress, [0, 1], [0.8, 1]);

    return (
        <section className="py-24 px-6">
            <div ref={targetRef} className="relative max-w-6xl mx-auto h-[600px] flex items-center justify-center">
                <motion.img 
                    src="/images/ShowcaseSection/kozepso.jpg"
                    alt="Középső bútor" 
                    className="absolute z-10 w-[600px] h-[800px] object-cover rounded-xl shadow-2xl"
                    style={{ scale: scaleMiddle }} 
                />

                <motion.img 
                    src="/images/ShowcaseSection/bal.jpg"
                    alt="Bal oldali bútor" 
                    className="absolute z-20 w-[600px] h-[500px] mt-30 object-cover rounded-xl shadow-lg"
                    style={{ x: xLeft }} 
                />

                <motion.img 
                    src="/images/ShowcaseSection/jobb.jpg"
                    alt="Jobb oldali bútor" 
                    className="absolute z-20 w-[500px] h-[400px] -mt-18 object-cover rounded-xl shadow-lg"
                    style={{ x: xRight }} 
                />
            </div>
        </section>
    );
}