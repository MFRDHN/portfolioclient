"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import {
  FaDownload, FaFilm,
  FaUsers, FaRocket,
  FaBullhorn, FaComments, FaHandshake, FaTasks,
  FaShoppingCart, FaChartLine, FaBalanceScale,
  FaFileWord, FaFileExcel, FaFilePowerpoint,
  FaBrain, FaPalette, FaTrophy, FaPuzzlePiece, FaExchangeAlt,
} from "react-icons/fa";
import { SiCanva, SiGoogle } from "react-icons/si";
import { easeOutExpo, staggerContainer, fadeSlideUp, scaleBlurIn } from "@/lib/animations";
import Magnetic from "@/components/effects/Magnetic";
import AmbientRedGlow from "@/components/effects/AmbientRedGlow";

export default function About() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const xWatermark = useTransform(scrollYProgress, [0, 1], [0, -400]);

  return (
    <section ref={containerRef} className="relative w-full z-20 bg-transparent overflow-x-clip">
      <div
        className="relative w-full bg-[#eeeeee] rounded-t-[80px] md:rounded-t-[120px] border-t-[3px] border-black/10 shadow-[0_-50px_80px_rgba(0,0,0,0.4)] -mt-24"
      >
        <AmbientRedGlow tone="light" className="overflow-hidden rounded-t-[80px] md:rounded-t-[120px]" />
        <div className="absolute top-20 left-0 w-full overflow-hidden opacity-[0.04] pointer-events-none select-none">
          <motion.h2
            style={{ x: xWatermark }}
            className="font-monument text-[20vw] whitespace-nowrap text-black uppercase will-change-transform"
          >
            Marina Wulandari — Laravel Developer —
          </motion.h2>
        </div>

        <div className="relative z-20 mx-auto w-full max-w-[1240px] px-6 md:px-10 lg:px-12 py-24 md:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-[320px_minmax(0,1fr)] gap-16 lg:gap-28 items-start">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
              className="min-w-0 space-y-8"
            >
              <motion.div variants={fadeSlideUp}>
                <span className="text-red-600 font-mono text-xs tracking-[0.5em] uppercase mb-4 block">
                  [ 01 . Profile ]
                </span>
                <h2 className="font-monument text-4xl sm:text-5xl md:text-7xl text-[#111] uppercase leading-none">
                  About
                  <br />
                  <span className="text-red-600">Me</span>
                </h2>
              </motion.div>

              <motion.div
                variants={fadeSlideUp}
                className="space-y-6 pt-10 border-t border-black/10"
              >
                <InfoItem label="Full Name" value="Marina Wulandari" />
                <InfoItem label="Location" value="Yogyakarta, Indonesia" />
                <InfoItem label="Specialization" value="Strategic Communication & Digital Media" />
                <InfoItem label="Status" value="Open to Professional Opportunities" />
              </motion.div>

              <motion.div variants={fadeSlideUp}>
                <Magnetic strength={0.15}>
                  <motion.a
                    href="https://drive.google.com/file/d/1Efpx1Xj0FcZ6bQ8m2TxSdGHetfbCAv5w/view?usp=drive_link"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="group relative w-fit px-6 py-4 bg-[#111] text-white overflow-hidden rounded-xl flex items-center gap-3 shadow-lg cursor-pointer"
                  >
                    <div className="absolute inset-0 bg-red-600 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />
                    <span className="relative z-10 font-monument text-[9px] tracking-widest uppercase">
                      Download CV
                    </span>
                    <FaDownload
                      size={14}
                      className="relative z-10 group-hover:-translate-y-0.5 transition-transform duration-300"
                    />
                  </motion.a>
                </Magnetic>
              </motion.div>
            </motion.div>

            <div className="min-w-0 space-y-8">
              <motion.p
                initial={{ opacity: 0, y: 30, filter: "blur(4px)" }}
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, ease: easeOutExpo, delay: 0.15 }}
                className="text-[#333] text-lg md:text-xl font-medium leading-relaxed whitespace-pre-line"
              >
                I’m a Government Science graduate with an entrepreneurial mindset and a strong interest in strategic communication, public relations, and the creative industry.

My experience spans community engagement, project coordination, independent business ventures, and digital commerce. From coordinating cross-team community initiatives to independently managing over IDR 50 million in digital marketplace transactions, I have developed a practical understanding of communication, negotiation, market dynamics, and relationship building.

I thrive at the intersection of people, business, and creativity. With a curious and adaptable mindset, I am continuously developing my capabilities in digital media, creative strategy, and brand communication to create value and contribute to meaningful initiatives.
              </motion.p>

              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={staggerContainer}
                className="space-y-6"
              >
                <SkillCard
                  title="Professional Competencies"
                  icons={[
                    { icon: <FaBullhorn />, color: "hover:text-red-500", label: "Public Relation" },
                    { icon: <FaComments />, color: "hover:text-blue-500", label: "Communication" },
                    { icon: <FaHandshake />, color: "hover:text-emerald-500", label: "Stakeholder Engagement" },
                    { icon: <FaTasks />, color: "hover:text-purple-500", label: "Project Coordination" },
                    { icon: <FaShoppingCart />, color: "hover:text-orange-500", label: "Digital Commerce" },
                    { icon: <FaChartLine />, color: "hover:text-green-600", label: "Market Analysis" },
                    { icon: <FaBalanceScale />, color: "hover:text-amber-600", label: "Negotiation" },
                    { icon: <FaRocket />, color: "hover:text-pink-500", label: "Entrepreneurship" },
                  ]}
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <SkillCard
                    title="Tools & Software"
                    icons={[
                      { icon: <SiCanva />, color: "hover:text-[#00C4CC]", label: "Canva" },
                      { icon: <FaFilm />, color: "hover:text-[#63C3F3]", label: "CapCut" },
                      { icon: <FaFileWord />, color: "hover:text-blue-500", label: "Word" },
                      { icon: <FaFileExcel />, color: "hover:text-green-500", label: "Excel" },
                      { icon: <FaFilePowerpoint />, color: "hover:text-orange-500", label: "PowerPoint" },
                      { icon: <SiGoogle />, color: "hover:text-[#4285F4]", label: "Workspace" },
                    ]}
                  />

                  <SkillCard
                    title="Soft Skills"
                    icons={[
                      { icon: <FaBrain />, color: "hover:text-yellow-500", label: "Critical Thinking" },
                      { icon: <FaPalette />, color: "hover:text-purple-500", label: "Creativity" },
                      { icon: <FaTrophy />, color: "hover:text-amber-500", label: "Leadership" },
                      { icon: <FaPuzzlePiece />, color: "hover:text-green-500", label: "Problem Solving" },
                      { icon: <FaExchangeAlt />, color: "hover:text-blue-500", label: "Adaptability" },
                      { icon: <FaUsers />, color: "hover:text-indigo-500", label: "Team Work" },
                    ]}
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        <div className="py-12 bg-black flex overflow-hidden -rotate-[2deg] translate-y-7 -mx-8 w-[calc(100%+4rem)] md:-mx-20 md:w-[calc(100%+10rem)]">
          <motion.div
            animate={{ x: [0, -1000] }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            className="flex gap-12 items-center whitespace-nowrap"
          >
            {[...Array(10)].map((_, i) => (
              <div
                key={i}
                className="flex gap-12 items-center text-white/20 font-monument text-2xl uppercase tracking-widest"
              >
                <span>Profesional</span>{" "}
                <div className="w-3 h-3 bg-red-600 rounded-full" />
                <span>Innovative Solutions</span>{" "}
                <div className="w-3 h-3 bg-red-600 rounded-full" />
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function InfoItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="group border-l-2 border-black/5 pl-4 hover:border-red-600 transition-all duration-500">
      <p className="text-[9px] font-mono text-black/30 uppercase tracking-[0.2em]">
        {label}
      </p>
      <p className="font-monument text-sm text-[#111] uppercase mt-1 group-hover:translate-x-1.5 transition-transform duration-300">
        {value}
      </p>
    </div>
  );
}

function SkillCard({
  title,
  icons,
}: {
  title: string;
  icons: { icon: React.ReactNode; color: string; label?: string }[];
}) {
  return (
    <motion.div
      variants={scaleBlurIn}
      className="p-6 sm:p-8 border border-black/10 bg-white/40 hover:bg-white hover:shadow-2xl transition-all duration-500 rounded-[40px] group flex flex-col justify-between h-full min-w-0"
    >
      <h4 className="font-monument text-[10px] text-black/40 uppercase tracking-[0.2em] mb-8 text-center sm:text-left group-hover:text-red-600 transition-colors duration-300">
        {title}
      </h4>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-x-4 gap-y-4 items-start mt-auto">
        {icons.map((item, idx) => (
          <motion.div
            key={idx}
            whileHover={{ scale: 1.15, y: -5 }}
            transition={{ type: "spring", stiffness: 400, damping: 15 }}
            className="flex flex-col items-center gap-2 cursor-pointer"
          >
            <div className={`text-3xl text-black/20 transition-colors duration-300 ${item.color}`}>
              {item.icon}
            </div>
            {item.label && (
              <span className="text-[9px] font-mono text-black/40 text-center uppercase tracking-wide leading-tight break-words">
                {item.label}
              </span>
            )}
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}