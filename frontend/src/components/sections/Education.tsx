"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import AmbientRedGlow from "@/components/effects/AmbientRedGlow";
import { easeOutExpo } from "@/lib/animations";

const FOCUS_AREAS = [
  "Public Policy",
  "Governance",
  "Strategic Communication",
  "Community Development",
  "Digital Governance",
  "Research Methodology",
];

const EDUCATION_PHOTOS = [
  {
    src: "/aset/edu1.webp",
    alt: "Universitas Muhammadiyah Yogyakarta — Academic Moment 01",
    caption: "UMY · 01",
  },
  {
    src: "/aset/edu2.webp",
    alt: "Universitas Muhammadiyah Yogyakarta — Academic Moment 02",
    caption: "UMY · 02",
  },
];

export default function Education() {
  return (
    <section
      id="education"
      className="relative min-h-screen bg-[#020202] pt-20 md:pt-28 pb-40 md:pb-52 px-6 md:px-12 lg:px-24 overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-[40vw] h-[40vw] bg-[#950101]/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[30vw] h-[30vw] bg-[#3e0000]/20 blur-[100px] rounded-full pointer-events-none" />
      <AmbientRedGlow />

      <motion.div
        initial={{ x: "0%" }}
        animate={{ x: "-50%" }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        className="absolute whitespace-nowrap text-[10vh] md:text-[14vh] font-monument uppercase text-white/[0.03] pointer-events-none z-0 top-1/2 -translate-y-1/2"
      >
        <span>Marina Wulandari 2026 — Education — Universitas Muhammadiyah Yogyakarta — S.IP. —&nbsp;</span>
        <span>Marina Wulandari 2026 — Education — Universitas Muhammadiyah Yogyakarta — S.IP. —&nbsp;</span>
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
            (03) EDUCATION
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30, filter: "blur(6px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: easeOutExpo, delay: 0.1 }}
            className="font-monument text-4xl sm:text-5xl md:text-7xl text-white uppercase leading-tight tracking-tight"
          >
            Academic
            <br />
            <span className="text-red-600 italic">Education</span>
          </motion.h2>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: easeOutExpo, delay: 0.2 }}
          className="max-w-xs font-mono text-[9px] uppercase tracking-[0.3em] text-white/30 md:text-right leading-relaxed"
        >
          Undergraduate foundation in governance, public policy &amp; strategic communication.
        </motion.p>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* LEFT COLUMN: EDUCATION DETAILS */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.8, ease: easeOutExpo }}
          className="lg:col-span-6 space-y-6"
        >
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-red-600/30 bg-red-600/10 px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.25em] text-red-500">
              <span className="h-1.5 w-1.5 rounded-full bg-red-600" />
              2022 – 2026
            </span>
            <span className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.25em] text-white/70">
              GPA 3.43 / 4.00
            </span>
          </div>

          <h3 className="font-monument text-2xl sm:text-3xl md:text-4xl text-white uppercase leading-tight tracking-tight">
            Universitas Muhammadiyah Yogyakarta
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4">
              <span className="block font-mono text-[9px] uppercase tracking-[0.3em] text-red-500/90 mb-1.5">
                Degree
              </span>
              <p className="text-sm text-white/85 font-medium leading-snug">
                Bachelor&apos;s Degree in Government Studies (S.IP.)
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4">
              <span className="block font-mono text-[9px] uppercase tracking-[0.3em] text-red-500/90 mb-1.5">
                Faculty
              </span>
              <p className="text-sm text-white/85 font-medium leading-snug">
                Faculty of Social and Political Sciences
              </p>
            </div>
          </div>

          <p className="text-white/65 text-sm sm:text-base font-light leading-relaxed">
            Completed undergraduate studies in Government Studies with academic exposure to public
            policy, governance, strategic communication, community development, digital governance,
            and research methodology.
          </p>

          <div className="flex flex-wrap gap-2 pt-2">
            {FOCUS_AREAS.map((area) => (
              <span
                key={area}
                className="px-3.5 py-1.5 rounded-full border border-white/10 bg-white/[0.03] font-mono text-[9px] uppercase tracking-[0.2em] text-white/60"
              >
                {area}
              </span>
            ))}
          </div>
        </motion.div>

        {/* RIGHT COLUMN: PHOTOS */}
        <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5 items-start">
          {EDUCATION_PHOTOS.map((photo, index) => (
            <motion.div
              key={photo.src}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.8, ease: easeOutExpo, delay: index * 0.12 }}
              className={`group relative overflow-hidden rounded-[20px] border border-white/10 bg-[#080808] aspect-[3/4] transition-colors duration-500 hover:border-red-600/40 ${
                index === 1 ? "sm:mt-10" : ""
              }`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 300px"
                className="object-cover grayscale-[45%] transition-all duration-700 ease-out group-hover:grayscale-0 group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                <span className="rounded-md border border-white/10 bg-black/50 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.25em] text-white/75 backdrop-blur-md">
                  {photo.caption}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
