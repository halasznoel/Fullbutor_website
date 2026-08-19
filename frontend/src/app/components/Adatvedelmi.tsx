"use client";

import { motion } from "framer-motion";


export default function Adatvedelmi(){
    return(
        <section className="bg-[#f9f9f9] py-24 overflow-hidden relative">
            <motion.div
                className="max-w-6xl mx-auto"
                initial="hidden"
                animate="visible"
            >
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }} 
                    transition={{ duration: 0.6 }}
                    className="text-4xl md:text-6xl font-light text-gray-900 mb-6 tracking-tight"
                >
                    Adatvédelmi tájékoztató
                </motion.h1>
                <motion.p>
                    
                </motion.p>
            </motion.div>
        </section>
    );
};