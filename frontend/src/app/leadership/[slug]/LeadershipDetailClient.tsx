"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { FaArrowLeft, FaEnvelope, FaInstagram, FaLinkedin } from "react-icons/fa";
import type { LeadershipItem } from "@/lib/types";

export default function LeadershipDetailClient({ item }: { item: LeadershipItem }) {
  const router = useRouter();
  const baseImages = item.images.length > 0 ? item.images : [item.image];
  const sliderImages =
    baseImages.length === 1
      ? [baseImages[0], baseImages[0], baseImages[0], baseImages[0]]
      : [...baseImages, ...baseImages];

  return (
    <main className="min-h-screen bg-[#030303] text-white selection:bg-red-600 overflow-x-hidden relative [touch-action:pan-y_pinch-zoom]">
      {/* BACKGROUND AMBIENCE */}
      <div className="fixed inset-0 z-0">
        <div className="absolute top-[-5%] right-[-5%] w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-red-600/10 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute bottom-[-5%] left-[-5%] w-[200px] md:w-[400px] h-[200px] md:h-[400px] bg-red-900/10 blur-[100px] rounded-full" />
      </div>

      <div className="relative z-10 pt-16 md:pt-20">
        {/* NAV BAR */}
        <nav className="p-6 md:p-10 flex justify-between items-center sticky top-0 bg-black/40 backdrop-blur-xl z-50">
          <motion.button
            whileHover={{ x: -5 }}
            onClick={() => router.back()}
            className="flex items-center gap-2 text-white/50 font-mono text-[10px] uppercase tracking-widest hover:text-red-600 transition-colors"
          >
            <FaArrowLeft size={14} />
            <span className="hidden sm:inline">Back</span>
          </motion.button>
        </nav>

        {/* HERO SECTION */}
        <section className="px-6 md:px-20 pt-16 md:pt-24 pb-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-[1px] bg-red-600" />
              <span className="text-red-600 font-mono text-[10px] uppercase tracking-[0.3em]">{item.category}</span>
            </div>

            <h1 className="font-monument text-3xl md:text-5xl lg:text-7xl uppercase leading-tight mb-8 tracking-tight max-w-5xl">
              {item.title}
            </h1>

            <div className="flex flex-wrap gap-2">
              {item.competencies.map((comp, i) => (
                <span key={i} className="px-4 py-2 border border-white/10 bg-white/[0.03] text-[9px] font-mono uppercase tracking-widest rounded-full">
                  {comp}
                </span>
              ))}
            </div>
          </motion.div>
        </section>

        {/* FULL COLOR INFINITE SLIDER */}
        <section className="py-12 md:py-20 border-y border-white/5 overflow-hidden">
          {sliderImages.length > 0 && (
            <motion.div
              animate={{ x: ["0%", "-50%"] }}
              transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
              className="flex gap-4 md:gap-8 pr-4 md:pr-8"
            >
              {sliderImages.map((img, i) => (
                <motion.div
                  key={i}
                  whileHover={{ scale: 0.97 }}
                  className="relative w-[320px] md:w-[700px] aspect-video flex-shrink-0 rounded-xl overflow-hidden border border-white/10 shadow-2xl shadow-black/50"
                >
                  <Image
                    src={img}
                    width={700}
                    height={394}
                    className={`w-full h-full object-cover ${item.imagePositions?.[img] || item.objectPosition || "object-center"}`}
                    alt={`${item.title} photo ${i + 1}`}
                  />
                </motion.div>
              ))}
            </motion.div>
          )}
          {sliderImages.length > 0 && (
            <div className="mt-6 px-6 md:px-20">
              <p className="font-mono text-[9px] text-white/20 uppercase tracking-[0.4em] animate-pulse">Auto-Scroll Gallery • Color Optimized</p>
            </div>
          )}
        </section>

        {/* DESCRIPTION */}
        <section className="px-6 md:px-20 py-14 md:py-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-[1px] bg-red-600" />
              <span className="text-red-600 font-mono text-[10px] uppercase tracking-[0.3em]">About this role</span>
            </div>
            <p className="text-white/70 text-lg md:text-2xl font-light leading-relaxed whitespace-pre-line">
              {item.description}
            </p>
          </motion.div>
        </section>

        {/* FOOTER CARD */}
        <footer className="px-4 md:px-10 pb-10">
          <div className="bg-[#080808] rounded-[3rem] md:rounded-[5rem] p-10 md:p-24 border border-white/5 relative overflow-hidden group">
            <div className="absolute top-[-30%] right-[-10%] w-[400px] h-[400px] bg-red-600/5 blur-[120px] rounded-full transition-opacity duration-1000 group-hover:opacity-100 opacity-50" />

            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-16 relative z-10">
              <div className="max-w-xl">
                <p className="font-mono text-[10px] text-red-600 tracking-[0.5em] uppercase mb-8">— Contact</p>
                <h2 className="font-monument text-3xl md:text-6xl uppercase leading-[1.1]">
                  Let&apos;s Work <br />
                  <span className="text-white/20 hover:text-red-600 transition-colors duration-700 cursor-pointer">Together</span>
                </h2>
              </div>

              <div className="flex gap-4 md:gap-6">
                {[
                  { icon: <FaInstagram />, link: "https://www.instagram.com/ailenowls" },
                  { icon: <FaLinkedin />, link: "https://www.linkedin.com/in/marina-wulandari-02b060433" },
                  { icon: <FaEnvelope />, link: "mailto:marinawulandari145@gmail.com" },
                ].map((social, i) => (
                  <motion.a
                    key={i}
                    href={social.link}
                    whileHover={{ y: -10, borderColor: "#dc2626" }}
                    className="w-14 h-14 md:w-20 md:h-20 flex items-center justify-center border border-white/10 rounded-full text-xl md:text-2xl hover:text-red-600 transition-all duration-300 bg-white/[0.02]"
                  >
                    {social.icon}
                  </motion.a>
                ))}
              </div>
            </div>

            <div className="mt-24 md:mt-40 pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
              <div className="flex flex-col items-center md:items-start gap-2 text-center md:text-left">
                <Image
                  src="/aset/logoportfolio.png"
                  alt="Marina Wulandari"
                  width={28}
                  height={27}
                  className="h-6 w-auto opacity-40"
                />
                <span className="font-mono text-[9px] text-white/20 uppercase">Create at 2026</span>
              </div>
              <div className="flex gap-8 font-mono text-[9px] uppercase tracking-widest text-white/30">
                <span
                  onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Back to Top
                </span>
                <span className="hover:text-white transition-colors cursor-pointer">Privacy Policy</span>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </main>
  );
}
