"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import ProjectGrid from "@/app/components/ProjectGrid";
import ImageGallery from "@/app/referenciak/ImageGallery";
import CustomCTA from "@/app/components/CustomCTA";

interface ReferenciakContentProps {
  title?: string;
  description?: string;
  references?: any[];
  strapiUrl?: string;
}

export default function ReferenciakContent({
  title,
  description,
  references = [],
  strapiUrl = ""
}: ReferenciakContentProps) {
  
  // ÁLLAPOT: Melyik projekt van éppen megnyitva? Ha null, akkor be van zárva a nézegető.
  const [selectedProject, setSelectedProject] = useState<any | null>(null);

  return (
    <div className="pt-32 pb-20 px-6">
      
      {/* FEJLÉC */}
      <div className="max-w-7xl mx-auto mb-16 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
          className="text-4xl md:text-6xl font-light text-gray-900 mb-6 tracking-tight"
        >
          {title || "Referenciáink"}
        </motion.h1>
        {description && (
          <motion.p
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}
            className="text-gray-500 max-w-2xl mx-auto text-lg font-light leading-relaxed"
          >
            {description}
          </motion.p>
        )}
      </div>

      {/* RÁCS: Megkapja a onProjectClick eseményt */}
      <div className="max-w-7xl mx-auto">
        <ProjectGrid 
          items={references} 
          strapiUrl={strapiUrl} 
          onProjectClick={(project) => setSelectedProject(project)} 
        />
      </div>

      {/* PRÉMIUM KÉPNÉZEGETŐ MODAL */}
      <ImageGallery 
        project={selectedProject} 
        strapiUrl={strapiUrl} 
        onClose={() => setSelectedProject(null)} 
      />

    </div>
  );
}