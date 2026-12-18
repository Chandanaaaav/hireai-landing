"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AlertTriangle, CalendarCheck, Check, Eye, FileText, Link2, Lock, Mail, Maximize2, Mic, ScanFace, Users, Video } from "lucide-react";
import { Avatar, ProductFrame } from "./ProductFrame";
import { EvaluateScreen, useStepper, Waveform } from "./JourneyScreens";
import { demoCandidates, demoEvaluation, demoInterview, demoRole } from "@/data/journey";
import type { FeaturePreviewKind } from "@/data/features";

const spring = { type: "spring" as const, stiffness: 220, damping: 26 };

function VideoPreview() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const id = window.setInterval(() => setOpen((o) => !o), 2600);
    return () => window.clearInterval(id);
  }, []);
  const c = demoCandidates[1];
  return (
    <ProductFrame title="Candidate → recorded interview">
      <div className="relative min-h-[250px]">
        <AnimatePresence mode="popLayout">
          {!open ? (
            <motion.div key="card" layoutId="vid" transition={spring} className="flex items-center gap-3 rounded-2xl bg-[#F4F6FA] p-3">
              <Avatar initials={c.initials} colour={c.colour} size={44} />
              <div className="flex-1">
                <p className="font-extrabold">{c.name}</p>
                <p className="text-xs text-[#444748]">{c.experience}</p>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#272B69] px-2.5 py-1 text-[11px] font-bold text-white">
                <Video className="h-3 w-3" aria-hidden="true" /> 3 answers
              </span>
            </motion.div>
          ) : (
            <motion.div key="video" layoutId="vid" transition={spring} className="overflow-hidden rounded-2xl bg-[#232527]">
              <div className="relative aspect-video">
                <img
                  src={c.avatarSrc}
                  alt={c.name}
                  className="absolute inset-0 h-full w-full object-cover object-top"
                />
                <span className="absolute left-3 top-3 rounded-full bg-black/50 px-2 py-0.5 text-[10px] font-bold text-[#FBF8E9]">Answer 1 · 0:48</span>
                <Maximize2 className="absolute right-3 top-3 h-4 w-4 text-[#FBF8E9]" aria-hidden="true" />
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/20">
                  <motion.div className="h-full bg-[#F49426]" initial={{ width: "0%" }} animate={{ width: "65%" }} transition={{ duration: 2.2 }} />
                </div>
              </div>
              <p className="px-3 py-2 text-xs text-[#D0D2D4]">“{demoInterview.question}”</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </ProductFrame>
  );
}

function ProctoringPreview() {
  const step = useStepper(2, 1300);
  return (
    <ProductFrame title="Monitored interview">
      <div className="relative aspect-video overflow-hidden rounded-2xl bg-[#232527]">
        <img
          src="/people/ananya-interview.jpg"
          alt="Candidate camera frame"
          className="absolute inset-0 h-full w-full object-cover object-top"
        />
        <svg viewBox="0 0 320 180" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <rect x="112" y="24" width="96" height="96" rx="12" fill="none" stroke="#7DCA86" strokeWidth="3" strokeDasharray="10 6" />
        </svg>
        <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-black/40 px-2 py-0.5 text-[10px] font-bold text-[#7DCA86]">
          <ScanFace className="h-3 w-3" aria-hidden="true" /> Face detected
        </span>
      </div>
      <AnimatePresence>
        {step >= 1 && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-3 flex items-start gap-2.5 rounded-2xl bg-[#FFF4E3] p-3 ring-1 ring-[#F49426]/40"
          >
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#F49426]" aria-hidden="true" />
            <div className="text-xs">
              <p className="font-bold">Browser tab changed at 01:42 · for review</p>
              <p className="text-[#444748]">Check the recording in context. A flag is not proof of misconduct.</p>
              {step >= 2 && (
                <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-2 inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1 font-bold ring-1 ring-[#E4E4E4]">
                  <Eye className="h-3 w-3" aria-hidden="true" /> Review moment
                </motion.span>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </ProductFrame>
  );
}

function TranscriptionPreview() {
  const step = useStepper(demoInterview.transcript.length, 1300);
  return (
    <ProductFrame title="Audio → transcript">
      <div className="flex items-center gap-3 rounded-2xl bg-[#232527] px-3 py-3">
        <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#F49426]">
          <Mic className="h-4 w-4 text-[#1A1C1E]" aria-hidden="true" />
        </span>
        <Waveform bars={40} className="h-8 flex-1" />
      </div>
      <div className="mt-3 space-y-2">
        {demoInterview.transcript.map((line, i) => (
          <motion.p
            key={i}
            initial={false}
            animate={{ opacity: step > i ? 1 : 0.15, filter: step > i ? "blur(0px)" : "blur(3px)" }}
            transition={{ duration: 0.5 }}
            className="rounded-xl bg-[#F4F6FA] p-2.5 text-xs leading-relaxed"
          >
            <span className="mr-2 font-bold text-[#8A8B8C]">0:{(i * 38 + 12).toString().padStart(2, "0")}</span>
            {i === 1 ? (
              <>
                Then I&apos;d compare sales across <mark className="rounded bg-[#FFE3BF] px-0.5">regions</mark> and channels…
              </>
            ) : (
              line
            )}
          </motion.p>
        ))}
      </div>
    </ProductFrame>
  );
}

function ShortlistingPreview() {
  const [compare, setCompare] = useState(false);
  useEffect(() => {
    const id = window.setInterval(() => setCompare((c) => !c), 2400);
    return () => window.clearInterval(id);
  }, []);
  const cands = demoCandidates.slice(0, 3);
  return (
    <ProductFrame title={compare ? "Comparison view" : "Completed interviews"}>
      <motion.ul layout className={compare ? "grid grid-cols-3 gap-2" : "grid gap-2"}>
        {cands.map((c) => (
          <motion.li key={c.id} layout transition={spring} className="rounded-2xl bg-[#F4F6FA] p-2.5">
            <motion.div layout="position" className={compare ? "text-center" : "flex items-center gap-3"}>
              <Avatar initials={c.initials} colour={c.colour} size={32} />
              <p className="truncate text-xs font-extrabold">{c.name}</p>
            </motion.div>
            {compare && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-2 space-y-1">
                {demoEvaluation.criteria.slice(0, 4).map((cr) => (
                  <div key={cr.key} className="h-1.5 rounded-full bg-[#E4E4E4]">
                    <div className="h-full rounded-full bg-[#F49426]" style={{ width: `${c.scores[cr.key] * 10}%` }} />
                  </div>
                ))}
                <p className="pt-1 text-[10px] font-bold text-[#272B69]">Assessment {c.assessment}%</p>
              </motion.div>
            )}
          </motion.li>
        ))}
      </motion.ul>
    </ProductFrame>
  );
}

function InvitesPreview() {
  const step = useStepper(3, 800);
  const cands = demoCandidates.slice(0, 3);
  return (
    <ProductFrame title="Personalised links">
      <div className="relative grid grid-cols-[auto_1fr] items-center gap-4">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#272B69] text-white">
          <Mail className="h-6 w-6" aria-hidden="true" />
        </div>
        <ul className="grid gap-2">
          {cands.map((c, i) => (
            <li key={c.id} className="relative flex items-center gap-2 rounded-2xl bg-[#F4F6FA] p-2">
              <Avatar initials={c.initials} colour={c.colour} size={28} />
              <span className="flex-1 truncate text-xs font-bold">{c.name}</span>
              {step > i ? (
                <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} className="inline-flex items-center gap-1 rounded-full bg-[#7DCA86] px-2 py-0.5 text-[10px] font-bold">
                  <Link2 className="h-3 w-3" aria-hidden="true" /> Link received
                </motion.span>
              ) : (
                <span className="text-[10px] text-[#8A8B8C]">waiting</span>
              )}
              {step === i && (
                <motion.span
                  aria-hidden="true"
                  className="absolute -left-14 top-1/2 h-3.5 w-5 -translate-y-1/2 rounded-sm bg-[#F49426]"
                  initial={{ x: 0, opacity: 0 }}
                  animate={{ x: 60, opacity: [0, 1, 0] }}
                  transition={{ duration: 0.7 }}
                />
              )}
            </li>
          ))}
        </ul>
      </div>
    </ProductFrame>
  );
}

function AssessmentPreview() {
  const step = useStepper(3, 900);
  const opts = ["WHERE", "HAVING", "ORDER BY", "LIMIT"];
  return (
    <ProductFrame title="SQL assessment · Q4 of 10">
      <p className="text-sm font-bold">Which clause filters groups after aggregation?</p>
      <ul className="mt-3 grid gap-2">
        {opts.map((o, i) => (
          <li key={o} className={`flex items-center gap-2 rounded-full px-3 py-2 text-xs font-semibold transition-colors ${step >= 2 && i === 1 ? "bg-[#FFF4E3] ring-1 ring-[#F49426]" : "bg-[#F4F6FA]"}`}>
            <span className={`h-3 w-3 rounded-full ${step >= 2 && i === 1 ? "bg-[#F49426]" : "bg-white ring-1 ring-[#E4E4E4]"}`} />
            {o}
          </li>
        ))}
      </ul>
      <div className="mt-3 flex gap-1.5 text-[10px] font-bold">
        {["Multiple choice", "Coding", "Written"].map((f) => (
          <span key={f} className="rounded-full bg-[#272B69] px-2 py-0.5 text-white">{f}</span>
        ))}
      </div>
      <div className="mt-3 h-1.5 rounded-full bg-[#E4E4E4]">
        <motion.div className="h-full rounded-full bg-[#272B69]" animate={{ width: `${30 + step * 10}%` }} />
      </div>
    </ProductFrame>
  );
}

function ResumePreview() {
  const step = useStepper(demoRole.skills.length, 650);
  return (
    <ProductFrame title="Resume → profile">
      <div className="grid grid-cols-2 gap-3">
        <div className="relative overflow-hidden rounded-2xl bg-white p-3 ring-1 ring-[#E4E4E4]">
          <FileText className="h-4 w-4 text-[#8A8B8C]" aria-hidden="true" />
          {[90, 70, 80, 55, 75, 60, 85].map((w, i) => (
            <div key={i} className="mt-2 h-1.5 rounded-full bg-[#E4E4E4]" style={{ width: `${w}%` }} />
          ))}
          <motion.div
            aria-hidden="true"
            className="absolute left-0 right-0 h-6 bg-gradient-to-b from-transparent via-[#F49426]/30 to-transparent"
            animate={{ top: ["-10%", "100%"] }}
            transition={{ repeat: Infinity, duration: 2.2, ease: "linear" }}
          />
        </div>
        <div className="rounded-2xl bg-[#F4F6FA] p-3">
          <p className="text-[10px] font-bold uppercase tracking-wider text-[#F49426]">Details found</p>
          <ul className="mt-2 grid gap-1.5">
            {demoRole.skills.map((s, i) => (
              <motion.li key={s} initial={false} animate={{ opacity: step > i ? 1 : 0.2, x: step > i ? 0 : -6 }} className="flex items-center gap-1.5 rounded-full bg-white px-2 py-1 text-[11px] font-bold">
                <Check className="h-3 w-3 text-[#2E7E40]" aria-hidden="true" /> {s}
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
      <p className="mt-2 text-[11px] text-[#444748]">Supported fields only — recruiters check before continuing.</p>
    </ProductFrame>
  );
}

function BulkPreview() {
  const step = useStepper(24, 120);
  return (
    <ProductFrame title="Campaign · Graduate Analysts">
      <div className="grid grid-cols-3 gap-2 text-center">
        {[
          ["Invited", 24],
          ["Completed", Math.min(step, 18)],
          ["Reviewed", Math.max(0, Math.min(step - 8, 12))],
        ].map(([l, n]) => (
          <div key={l as string} className="rounded-2xl bg-[#F4F6FA] p-2">
            <p className="font-display text-2xl text-[#1A1C1E]">{n}</p>
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#8A8B8C]">{l}</p>
          </div>
        ))}
      </div>
      <div className="mt-3 grid grid-cols-8 gap-1.5" aria-hidden="true">
        {Array.from({ length: 24 }).map((_, i) => (
          <motion.span key={i} className="aspect-square rounded-full" animate={{ backgroundColor: i < step ? (i % 3 === 0 ? "#7DCA86" : "#F9D460") : "#E4E4E4" }} />
        ))}
      </div>
    </ProductFrame>
  );
}

function CareersPreview() {
  return (
    <ProductFrame title="careers · your company">
      <div className="rounded-2xl bg-[#272B69] p-3 text-white">
        <p className="text-[10px] font-bold uppercase tracking-wider text-[#F9D460]">Your logo here</p>
        <p className="font-display text-lg">JOIN OUR TEAM</p>
      </div>
      <ul className="mt-3 grid gap-2">
        {[demoRole.title, "Support Lead", "Frontend Developer"].map((r, i) => (
          <motion.li key={r} initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.12 }} className="flex items-center justify-between rounded-2xl bg-[#F4F6FA] p-2.5 text-xs">
            <span className="font-bold">{r}</span>
            <span className="rounded-full bg-[#F49426] px-2.5 py-1 font-bold">Apply</span>
          </motion.li>
        ))}
      </ul>
    </ProductFrame>
  );
}

function SchedulingPreview() {
  const step = useStepper(2, 1100);
  return (
    <ProductFrame title="Live round · scheduling">
      <div className="grid grid-cols-5 gap-1.5 text-center text-[10px]">
        {["Mon", "Tue", "Wed", "Thu", "Fri"].map((d, i) => (
          <div key={d} className={`rounded-xl p-2 ${i === 2 && step >= 1 ? "bg-[#F49426] font-bold" : "bg-[#F4F6FA]"}`}>
            <p className="font-bold">{d}</p>
            <p>{10 + i}:00</p>
          </div>
        ))}
      </div>
      <AnimatePresence>
        {step >= 2 && (
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-3 flex items-center gap-2 rounded-2xl bg-[#F4F6FA] p-3 text-xs">
            <CalendarCheck className="h-4 w-4 text-[#2E7E40]" aria-hidden="true" />
            <span><strong>Invitation sent</strong> · meeting link created</span>
          </motion.div>
        )}
      </AnimatePresence>
    </ProductFrame>
  );
}

function AccessPreview() {
  const roles = [
    { r: "Admin", a: ["Settings", "Roles", "Candidates"] },
    { r: "Recruiter", a: ["Roles", "Candidates"] },
    { r: "Hiring manager", a: ["Own roles"] },
  ];
  const step = useStepper(roles.length, 900);
  return (
    <ProductFrame title="Team access">
      <ul className="grid gap-2">
        {roles.map((role, i) => (
          <li key={role.r} className="flex items-center gap-2 rounded-2xl bg-[#F4F6FA] p-2.5 text-xs">
            <Users className="h-4 w-4 text-[#272B69]" aria-hidden="true" />
            <span className="w-28 font-bold">{role.r}</span>
            <span className="flex flex-wrap gap-1">
              {role.a.map((a) => (
                <motion.span key={a} initial={false} animate={{ opacity: step > i ? 1 : 0.25 }} className="rounded-full bg-white px-2 py-0.5 font-semibold ring-1 ring-[#E4E4E4]">
                  {a}
                </motion.span>
              ))}
            </span>
            <Lock className="ml-auto h-3.5 w-3.5 text-[#8A8B8C]" aria-hidden="true" />
          </li>
        ))}
      </ul>
      <p className="mt-2 text-[10px] text-[#8A8B8C]">Role names are illustrative.</p>
    </ProductFrame>
  );
}

const previews: Record<FeaturePreviewKind, () => React.JSX.Element> = {
  evaluation: EvaluateScreen,
  video: VideoPreview,
  proctoring: ProctoringPreview,
  transcription: TranscriptionPreview,
  shortlisting: ShortlistingPreview,
  invites: InvitesPreview,
  assessment: AssessmentPreview,
  resume: ResumePreview,
  bulk: BulkPreview,
  careers: CareersPreview,
  scheduling: SchedulingPreview,
  access: AccessPreview,
};

export function FeaturePreview({ kind }: { kind: FeaturePreviewKind }) {
  const Preview = previews[kind];
  return <Preview />;
}
