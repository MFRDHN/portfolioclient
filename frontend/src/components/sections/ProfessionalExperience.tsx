"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import CircularGallery from "@/components/effects/CircularGallery";
import AmbientRedGlow from "@/components/effects/AmbientRedGlow";
import { experiences } from "@/lib/content";
import { easeOutExpo } from "@/lib/animations";

export default function ProfessionalExperience() {
  const [galleryFont, setGalleryFont] = useState("bold 28px Figtree");

  useEffect(() => {
    const family = getComputedStyle(document.documentElement)
      .getPropertyValue("--font-monument")
      .trim();
    if (family) setGalleryFont(`900 13px ${family}`);
  }, []);
  return (
    <section
      id="experience"
      className="relative min-h-screen bg-[#020202] pt-20 md:pt-28 pb-40 md:pb-52 px-6 md:px-12 lg:px-24 overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-[40vw] h-[40vw] bg-[#950101]/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[30vw] h-[30vw] bg-[#3e0000]/20 blur-[100px] rounded-full pointer-events-none" />

      <motion.div
        initial={{ x: "0%" }}
        animate={{ x: "-50%" }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        className="absolute whitespace-nowrap text-[10vh] md:text-[14vh] font-monument uppercase text-white/[0.03] pointer-events-none z-0 top-1/2 -translate-y-1/2"
      >
        <span>Marina Wulandari 2026 — Experience — Professional Journey — Soft Skills —&nbsp;</span>
        <span>Marina Wulandari 2026 — Experience — Professional Journey — Soft Skills —&nbsp;</span>
      </motion.div>

      <div className="relative z-10 max-w-6xl mx-auto mb-12 md:mb-16 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
        <div>
          <motion.span
            initial={{ opacity: 0, y: 20, filter: "blur(4px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: easeOutExpo }}
            className="text-red-600 font-mono text-[10px] tracking-[0.6em] uppercase mb-4 block"
          >
            (03) PROFESSIONAL
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30, filter: "blur(6px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: easeOutExpo, delay: 0.1 }}
            className="font-monument text-4xl sm:text-5xl md:text-7xl text-white uppercase leading-tight tracking-tight"
          >
            Experience
            <br />
            <span className="text-red-600 italic">Journey</span>
          </motion.h2>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: easeOutExpo, delay: 0.2 }}
          className="max-w-xs font-mono text-[9px] uppercase tracking-[0.3em] text-white/30 md:text-right leading-relaxed"
        >
          A visual index of {experiences.length.toString().padStart(2, "0")} professional
          experiences — open any frame to read the case.
        </motion.p>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        <div
          className="relative"
          style={{ height: '65vh', minHeight: 520, position: 'relative' }}
        >
          <AmbientRedGlow />

          <CircularGallery
            className="relative z-10"
            items={experiences}
            bend={3}
            textColor="#ffffff"
            borderRadius={0.05}
            itemSize={1}
            itemAspect={0.78}
            gap={0.26}
            wave={1}
            fadeEdges={0.12}
            shadow={0.25}
            showTitles={true}
            titlePosition="inside"
            cardOverlay={0.4}
            grayscale={true}
            grayscaleAmount={0.78}
            snap={true}
            intro={true}
            font={galleryFont}
          />
        </div>
      </div>
    </section>
  );
}
