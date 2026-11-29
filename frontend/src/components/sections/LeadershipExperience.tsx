"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import Folder from "@/components/effects/Folder";
import AmbientRedGlow from "@/components/effects/AmbientRedGlow";
import { easeOutExpo } from "@/lib/animations";
import { leadershipExperiences } from "@/lib/content";

export default function LeadershipExperience() {
  const [folderSize, setFolderSize] = useState(1.25);

  useEffect(() => {
    const updateSize = () => {
      setFolderSize(window.innerWidth < 640 ? 1.0 : 1.3);
    };
    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  return (
    <section
      id="leadership"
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
        <span>Marina Wulandari 2026 — Leadership — Organization — Community — Initiative —&nbsp;</span>
        <span>Marina Wulandari 2026 — Leadership — Organization — Community — Initiative —&nbsp;</span>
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
            (04) LEADERSHIP
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30, filter: "blur(6px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: easeOutExpo, delay: 0.1 }}
            className="font-monument text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-white uppercase leading-tight tracking-tight"
          >
            Leadership &amp; Organization
            <br />
            <span className="text-red-600 italic">Experience</span>
          </motion.h2>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: easeOutExpo, delay: 0.2 }}
          className="max-w-xs font-mono text-[9px] uppercase tracking-[0.3em] text-white/30 md:text-right leading-relaxed"
        >
          Click the folder to open — drag documents out or tap any card to inspect.
        </motion.p>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto min-h-[380px] md:min-h-[460px] flex flex-col items-center justify-center">
        <Folder
          label="Leadership"
          mode="flap"
          variant="glass"
          color="#dc2626"
          paperColor="#ffffff"
          theme="dark"
          layout="spread"
          size={folderSize}
          zoomScale={1.55}
        >
          {leadershipExperiences.map((item) => (
            <div
              key={item.slug}
              className="flex h-full w-full flex-col bg-white p-[6px]"
            >
              <div className="relative h-[44%] w-full shrink-0 overflow-hidden rounded-[4px] bg-neutral-200">
                <img
                  src={item.image}
                  alt={item.title}
                  draggable={false}
                  className={`block h-full w-full object-cover ${item.objectPosition || "object-center"} pointer-events-none select-none`}
                />
              </div>
              <div className="flex-1 pt-[5px] px-[2px] flex flex-col gap-[2px] overflow-hidden">
                <span className="block truncate text-[8px] font-bold tracking-tight text-neutral-900 leading-tight">
                  {item.title}
                </span>
                <span className="block text-[5.8px] font-normal text-neutral-600 leading-[1.35] line-clamp-3">
                  {item.summary}
                </span>
              </div>
              <Link
                href={`/leadership/${item.slug}`}
                onPointerDown={(e) => e.stopPropagation()}
                onClick={(e) => e.stopPropagation()}
                className="mt-[4px] block w-full shrink-0 rounded-[3px] bg-red-600 px-[6px] py-[3.5px] text-center text-[6px] font-semibold uppercase tracking-wider text-white transition-colors hover:bg-red-700 cursor-pointer"
              >
                View Detail
              </Link>
            </div>
          ))}
        </Folder>
      </div>
    </section>
  );
}
