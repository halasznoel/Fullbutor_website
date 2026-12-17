"use client";

import { motion } from "framer-motion";


export default function AdatvedelmiContent() {
    return(
        <section className="bg-neutral-50 pt-32 min-h-screen overflow-hidden select-none">
            <div className="max-w-7xl mx-auto px-6">
                <div className="mb-20 md:mb-28 max-w-3xl mx-auto text-center">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="text-4xl md:text-6xl font-light text-gray-900 mb-6 tracking-tight"
                    >
                        Adatvédelmi tájékoztató
                    </motion.h1>
                </div>

                <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="text-xl md:text-3xl font-light text-gray-900 mb-6 tracking-tight"
                >
                    Hatályos: 2026. augusztus 30. napjától visszavonásig
                </motion.h2>
                <div className="text-justify">
                    <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            className="text-xl md:text-xl font-light text-gray-900 mb-6 tracking-tight"
                    >
                        A <strong>Full Bútor Kft.</strong> (a továbbiakban: <strong>Adatkezelő</strong>) magára nézve kötelezőnek ismeri el a jelen jogi közlemény tartalmát. Kötelezettséget vállal arra, hogy tevékenységével kapcsolatos minden adatkezelés megfelel a jelen szabályzatban és a hatályos nemzeti jogszabályokban, valamint az Európai Unió jogi aktusaiban meghatározott elvárásoknak.
                    </motion.p>
        
                    <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            className="text-xl md:text-xl font-light text-gray-900 mb-6 tracking-tight"
                    >
                        Jelen tájékoztató célja, hogy a weboldal látogatói, valamint az árajánlatot kérő és érdeklődő ügyfelek (a továbbiakban: <strong>Érintett</strong>) átlátható, egyértelmű és részletes információt kapjanak személyes adataik kezeléséről. 
                    </motion.p>

                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="text-xl md:text-3xl font-light text-gray-900 mb-6 tracking-tight"
                    >
                        I. Az Adatkezelő adatai és elérhetőségei 
                    </motion.h2>

                    <motion.ul
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="text-xl md:text-xl font-light text-gray-900 mb-6 tracking-tight"
                    >
                        
                    </motion.ul>
                </div>
            </div>
        </section>
    );
};