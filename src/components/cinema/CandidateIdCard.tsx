"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, RotateCw } from "lucide-react";
import { storyCandidate } from "@/data/laptopJourney";

interface CandidateIdCardProps {
  shortlisted: boolean;
  onViewSampleInterview: () => void;
  className?: string;
}

export function CandidateIdCard({
  shortlisted,
  onViewSampleInterview,
  className = "",
}: CandidateIdCardProps) {
  const [flipped, setFlipped] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, mx: 50, my: 30 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 14,
      ry: (px - 0.5) * 16,
      mx: px * 100,
      my: py * 100,
    });
  };

  const resetTilt = () => {
    setTilt({ rx: 0, ry: 0, mx: 50, my: 30 });
  };

  return (
    <motion.div
      initial={{ y: -220, rotateZ: 7, opacity: 0 }}
      animate={{ y: 0, rotateZ: [-4, 2.2, -0.8, 0], opacity: 1 }}
      transition={{
        y: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
        rotateZ: { duration: 2.6, times: [0, 0.38, 0.72, 1], ease: "easeOut" },
        opacity: { duration: 0.45 },
      }}
      className={`relative select-none origin-top ${className}`}
      style={{ perspective: 1200 }}
    >
      {/* Woven Rooman Lanyard Strap from top viewport */}
      <div className="mx-auto flex w-14 flex-col items-center" aria-hidden="true">
        <div className="relative h-24 w-9 overflow-hidden bg-gradient-to-b from-[#171A45] via-[#272B69] to-[#202458] shadow-[0_8px_20px_rgba(0,0,0,0.45)]">
          <div className="absolute inset-y-0 left-1 w-0.5 bg-[#F49426]/65" />
          <div className="absolute inset-y-0 right-1 w-0.5 bg-[#F49426]/65" />
          <div className="absolute inset-x-0 bottom-2 text-center text-[7px] font-extrabold tracking-[0.2em] text-[#FBF8E9]/85">
            ROOMAN
          </div>
          <div className="absolute inset-x-0 bottom-0 h-2 bg-[#11132F]/80" />
        </div>

        {/* Chrome Swivel Alligator Clasp & Ring */}
        <svg viewBox="0 0 64 48" className="-mt-1 h-11 w-14 drop-shadow-[0_4px_8px_rgba(0,0,0,0.45)]">
          <defs>
            <linearGradient id="chromeMetal" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#F5F7FA" />
              <stop offset="35%" stopColor="#A6ADB8" />
              <stop offset="68%" stopColor="#E6E9EE" />
              <stop offset="100%" stopColor="#6C737E" />
            </linearGradient>
          </defs>
          <rect x="20" y="1" width="24" height="9" rx="3" fill="url(#chromeMetal)" stroke="#4D535E" strokeWidth="1" />
          <path d="M27 10 h10 l3 16 c0 4 -4 7 -8 7 c-4 0 -8 -3 -8 -7 z" fill="url(#chromeMetal)" stroke="#4A505A" strokeWidth="1" />
          <circle cx="32" cy="18" r="3" fill="#1A1C1E" />
          <ellipse cx="32" cy="36" rx="11" ry="6" fill="none" stroke="url(#chromeMetal)" strokeWidth="3.2" />
          <rect x="25" y="39" width="14" height="5" rx="2" fill="url(#chromeMetal)" />
        </svg>
      </div>

      {/* Interactive 3D Flippable Polycarbonate Holder */}
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={resetTilt}
        animate={{
          rotateX: tilt.rx,
          rotateY: flipped ? 180 + tilt.ry : tilt.ry,
        }}
        transition={{ type: "spring", stiffness: 220, damping: 20 }}
        style={{ transformStyle: "preserve-3d" }}
        className="relative -mt-2 w-[264px] cursor-pointer sm:w-[278px]"
        onClick={() => setFlipped((f) => !f)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setFlipped((f) => !f);
          }
        }}
        aria-label={`Candidate ID card for ${storyCandidate.name}, ${storyCandidate.role}. Activate to ${flipped ? "view front profile" : "flip and view details"}.`}
      >
        {/* FRONT FACE */}
        <div
          style={{ backfaceVisibility: "hidden" }}
          className="relative overflow-hidden rounded-[22px] border border-white/45 bg-gradient-to-br from-[#FCFCFD]/95 via-[#F4F6FA]/95 to-[#E8ECF3]/95 p-4 text-[#1A1C1E] shadow-[0_28px_60px_-14px_rgba(0,0,0,0.65),inset_0_1px_1px_rgba(255,255,255,0.9)]"
        >
          {/* Specular polycarbonate reflection */}
          <div
            className="pointer-events-none absolute inset-0 opacity-60 transition-opacity"
            style={{
              background: `radial-gradient(circle at ${tilt.mx}% ${tilt.my}%, rgba(255,255,255,0.75) 0%, rgba(255,255,255,0.08) 45%, transparent 72%)`,
            }}
          />

          {/* Top holder slot + corner eyelets */}
          <div className="relative mb-3 flex items-center justify-between">
            <span className="h-2.5 w-2.5 rounded-full border border-[#B9C0CC] bg-[#D5DBE5] shadow-inner" />
            <span className="h-2 w-14 rounded-full border border-[#C7CDD8] bg-[#DCE1EB]/80 shadow-inner" />
            <span className="h-2.5 w-2.5 rounded-full border border-[#B9C0CC] bg-[#D5DBE5] shadow-inner" />
          </div>

          <div className="relative flex items-start justify-between gap-2 border-b border-[#DCE0E8] pb-2.5">
            <div>
              <p className="font-display text-sm tracking-tight text-[#272B69]">HIREAI</p>
              <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#444748]">
                CANDIDATE PROFILE
              </p>
            </div>
            <span className="rounded-full bg-[#EFEFEF] px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-[#444748] ring-1 ring-black/5">
              Sample Profile
            </span>
          </div>

          {/* Photorealistic Candidate Photo + Key Summary */}
          <div className="relative mt-3 flex items-center gap-3">
            <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl border border-black/10 bg-[#232527] shadow-sm">
              <img
                src={storyCandidate.portrait}
                alt={storyCandidate.name}
                className="h-full w-full object-cover object-top"
              />
            </div>
            <div className="min-w-0">
              <p className="text-base font-extrabold leading-tight text-[#1A1C1E]">{storyCandidate.name}</p>
              <p className="mt-0.5 text-xs font-bold text-[#272B69]">{storyCandidate.role}</p>
              <p className="mt-1 text-[11px] font-medium text-[#444748]">{storyCandidate.location}</p>
            </div>
          </div>

          {/* Data Rows */}
          <dl className="relative mt-3 space-y-1.5 border-t border-[#DCE0E8] pt-2.5 text-[11px]">
            <div className="flex items-center justify-between gap-2">
              <dt className="font-bold uppercase tracking-wider text-[#8A8B8C]">Skills</dt>
              <dd className="truncate font-semibold text-[#1A1C1E]">SQL, Python, Power BI</dd>
            </div>
            <div className="flex items-center justify-between gap-2">
              <dt className="font-bold uppercase tracking-wider text-[#8A8B8C]">Status</dt>
              <dd>
                {shortlisted ? (
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#7DCA86] px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#1A1C1E]">
                    <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                    SHORTLISTED
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FBF8E9] px-2 py-0.5 text-[10px] font-bold text-[#1A1C1E] ring-1 ring-[#F49426]/50">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#F49426]" />
                    Interview Scheduled
                  </span>
                )}
              </dd>
            </div>
          </dl>

          <div className="relative mt-3 flex items-center justify-between border-t border-[#DCE0E8] pt-2 text-[10px] font-bold uppercase tracking-wider text-[#272B69]">
            <span>Click to inspect profile</span>
            <RotateCw className="h-3 w-3 text-[#F49426]" aria-hidden="true" />
          </div>
        </div>

        {/* BACK FACE (FLIPPED DETAIL VIEW) */}
        <div
          style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
          className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[22px] border border-white/25 bg-[#1A1C1E] p-4 text-[#FBF8E9] shadow-[0_28px_60px_-14px_rgba(0,0,0,0.65)]"
        >
          <div>
            <div className="flex items-center justify-between border-b border-white/15 pb-2">
              <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#F49426]">
                SAMPLE PROFILE · DETAIL
              </span>
              <span className="text-[10px] font-semibold text-[#D0D2D4]">Flip back ↺</span>
            </div>

            <p className="mt-2.5 text-sm font-extrabold">{storyCandidate.name}</p>
            <p className="text-[11px] text-[#D0D2D4]">{storyCandidate.experience}</p>

            <p className="mt-2.5 text-xs leading-relaxed text-[#E4E4E4]">{storyCandidate.summary}</p>

            <div className="mt-3 flex flex-wrap gap-1.5">
              {storyCandidate.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full bg-white/10 px-2.5 py-0.5 text-[10px] font-semibold text-[#FBF8E9]"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-2 border-t border-white/15 pt-2.5">
            <div className="flex items-center justify-between text-[11px]">
              <span className="text-[#A3A5A8]">Interview status</span>
              <span className="font-bold text-[#7DCA86]">
                {shortlisted ? "SHORTLISTED" : "Interview Scheduled"}
              </span>
            </div>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setFlipped(false);
                onViewSampleInterview();
              }}
              className="flex w-full items-center justify-center gap-1.5 rounded-full bg-[#F49426] px-3 py-2 text-xs font-bold text-[#1A1C1E] transition-colors hover:bg-[#E08218]"
            >
              <span>View Sample Interview</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
