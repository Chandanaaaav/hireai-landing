"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown, Check, Link2, Mic, Play, RotateCcw, Send, Sparkles } from "lucide-react";
import { Avatar, ProductFrame } from "./ProductFrame";
import { demoCandidates, demoEvaluation, demoInterview, demoRole } from "@/data/journey";

const spring = { type: "spring" as const, stiffness: 220, damping: 26 };

/** Loops a step counter so previews play continuously while visible. */
export function useStepper(steps: number, interval = 900, active = true) {
  const [step, setStep] = useState(0);
  useEffect(() => {
    if (!active) return;
    const id = window.setInterval(() => setStep((s) => (s + 1) % (steps + 3)), interval);
    return () => window.clearInterval(id);
  }, [steps, interval, active]);
  return Math.min(step, steps);
}

export function Waveform({ bars = 28, active = true, colour = "#F49426", className = "h-8" }: { bars?: number; active?: boolean; colour?: string; className?: string }) {
  return (
    <div className={`flex items-center gap-[3px] ${className}`} aria-hidden="true">
      {Array.from({ length: bars }).map((_, i) => {
        // Rounded so server- and client-rendered transforms match exactly (avoids hydration mismatch).
        const base = Math.round((0.25 + 0.75 * Math.abs(Math.sin(i * 0.7) * Math.cos(i * 0.23))) * 100) / 100;
        return (
          <motion.span
            key={i}
            className="w-[3px] rounded-full"
            style={{ backgroundColor: colour, height: "100%" }}
            initial={{ scaleY: base }}
            animate={active ? { scaleY: [base, Math.max(0.15, 1 - base), base] } : { scaleY: 0.15 }}
            transition={{ duration: 0.9 + (i % 5) * 0.12, repeat: Infinity, ease: "easeInOut" }}
          />
        );
      })}
    </div>
  );
}

/* 01 ─ Create the role */
export function CreateRoleScreen() {
  const step = useStepper(4, 850);
  return (
    <ProductFrame title="New role · question set-up">
      <div className="grid gap-3">
        <div className="rounded-2xl bg-[#F4F6FA] p-3">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#8A8B8C]">Job title</p>
          <p className="text-lg font-extrabold">{demoRole.title}</p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {demoRole.skills.map((s) => (
              <span key={s} className="rounded-full bg-white px-2.5 py-1 text-xs font-semibold text-[#272B69] ring-1 ring-[#E4E4E4]">
                {s}
              </span>
            ))}
          </div>
          <p className="mt-2 text-xs leading-relaxed text-[#444748]">{demoRole.description}</p>
        </div>
        <div className="flex items-center gap-2 text-xs font-semibold text-[#444748]">
          <motion.span animate={{ y: [0, 3, 0] }} transition={{ repeat: Infinity, duration: 1.4 }}>
            <ArrowDown className="h-4 w-4 text-[#F49426]" aria-hidden="true" />
          </motion.span>
          <Sparkles className="h-3.5 w-3.5 text-[#F49426]" aria-hidden="true" />
          Suggested questions — review and edit before sending
        </div>
        <ol className="grid gap-2">
          {demoRole.questions.map((q, i) => (
            <AnimatePresence key={q}>
              {step > i && (
                <motion.li
                  initial={{ opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={spring}
                  className={`flex gap-3 rounded-2xl p-3 text-sm ${i === 0 ? "bg-[#FFF4E3]" : "bg-[#F4F6FA]"}`}
                >
                  <span className="font-extrabold text-[#F49426]">0{i + 1}</span>
                  <span className="font-medium leading-snug">{q}</span>
                </motion.li>
              )}
            </AnimatePresence>
          ))}
        </ol>
      </div>
    </ProductFrame>
  );
}

/* 02 ─ Invite candidates */
export function InviteScreen() {
  const step = useStepper(demoCandidates.length, 700);
  return (
    <ProductFrame title={`${demoRole.title} · invitations`}>
      <div className="flex items-center justify-between">
        <p className="text-sm font-bold">{Math.min(step, demoCandidates.length)} of {demoCandidates.length} links sent</p>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F49426] px-3 py-1.5 text-xs font-bold text-[#1A1C1E]">
          <Send className="h-3.5 w-3.5" aria-hidden="true" /> Send invitations
        </span>
      </div>
      <ul className="mt-3 grid gap-2">
        {demoCandidates.map((c, i) => {
          const sent = step > i;
          return (
            <li key={c.id} className="relative flex items-center gap-3 overflow-hidden rounded-2xl bg-[#F4F6FA] p-2.5">
              <Avatar initials={c.initials} colour={c.colour === "#F4F6FA" ? "#F9D460" : c.colour} />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-bold">{c.name}</p>
                <p className="flex items-center gap-1 truncate text-[11px] text-[#444748]">
                  <Link2 className="h-3 w-3 text-[#272B69]" aria-hidden="true" /> Personal interview link
                </p>
              </div>
              <AnimatePresence mode="wait">
                {sent ? (
                  <motion.span key="sent" initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="inline-flex items-center gap-1 rounded-full bg-[#7DCA86] px-2.5 py-1 text-[11px] font-bold">
                    <Check className="h-3 w-3" aria-hidden="true" /> Sent
                  </motion.span>
                ) : (
                  <motion.span key="queued" exit={{ opacity: 0 }} className="rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-[#8A8B8C] ring-1 ring-[#E4E4E4]">
                    Queued
                  </motion.span>
                )}
              </AnimatePresence>
              {step === i + 1 && (
                <motion.span
                  aria-hidden="true"
                  className="absolute left-0 top-1/2 h-4 w-6 -translate-y-1/2 rounded bg-[#F49426]"
                  initial={{ x: -30, opacity: 0 }}
                  animate={{ x: 280, opacity: [0, 1, 0] }}
                  transition={{ duration: 0.7 }}
                />
              )}
            </li>
          );
        })}
      </ul>
    </ProductFrame>
  );
}

/* 03 ─ Conduct AI interview */
export function InterviewScreen() {
  const step = useStepper(demoInterview.transcript.length, 1600);
  const cand = demoCandidates[0];
  return (
    <ProductFrame title="Recorded interview · question 1 of 3">
      <div className="relative aspect-video overflow-hidden rounded-2xl bg-[#232527]">
        <img
          src={cand.avatarSrc}
          alt={cand.name}
          className="absolute inset-0 h-full w-full object-cover object-top"
        />
        <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-black/50 px-2.5 py-1 text-[11px] font-bold text-[#FBF8E9]">
          <motion.span className="h-2 w-2 rounded-full bg-[#CF3E2A]" animate={{ opacity: [1, 0.3, 1] }} transition={{ repeat: Infinity, duration: 1.2 }} />
          REC {demoInterview.duration}
        </span>
        <span className="absolute right-3 top-3 rounded-full bg-black/40 px-2.5 py-1 text-[11px] font-semibold text-[#FBF8E9]">{cand.name}</span>
        <div className="absolute bottom-3 left-3 right-3 flex items-center gap-2 rounded-full bg-black/45 px-3 py-1.5">
          <Mic className="h-3.5 w-3.5 text-[#F49426]" aria-hidden="true" />
          <Waveform bars={34} className="h-5 flex-1" />
        </div>
      </div>
      <p className="mt-3 text-[11px] font-bold uppercase tracking-wider text-[#F49426]">Question</p>
      <p className="text-sm font-bold leading-snug">“{demoInterview.question}”</p>
      <div className="mt-3 rounded-2xl bg-[#F4F6FA] p-3">
        <p className="text-[11px] font-bold uppercase tracking-wider text-[#8A8B8C]">Live transcript</p>
        <div className="mt-1 space-y-1.5 text-xs leading-relaxed text-[#1A1C1E]" aria-live="off">
          {demoInterview.transcript.map((line, i) =>
            step > i ? (
              <motion.p key={i} initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }}>
                {line}
              </motion.p>
            ) : null,
          )}
          {step <= demoInterview.transcript.length - 1 && (
            <motion.span className="inline-block h-3 w-1.5 bg-[#F49426]" animate={{ opacity: [1, 0, 1] }} transition={{ repeat: Infinity, duration: 0.9 }} />
          )}
        </div>
      </div>
    </ProductFrame>
  );
}

/* 04 ─ Evaluate response */
export function EvaluateScreen() {
  const step = useStepper(3, 1100);
  const cand = demoCandidates[0];
  return (
    <ProductFrame title={`Evaluation report · ${cand.name}`}>
      <div className="grid gap-3">
        <div className="rounded-2xl bg-[#F4F6FA] p-3 text-xs leading-relaxed">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#8A8B8C]">From the answer</p>
          {demoInterview.transcript.slice(0, 2).map((line, i) => (
            <p
              key={i}
              className={`mt-1 rounded-lg px-1.5 py-0.5 transition-colors duration-500 ${
                i === demoEvaluation.evidenceLine && step >= 1 ? "bg-[#FFE3BF] ring-1 ring-[#F49426]" : ""
              }`}
            >
              {line}
            </p>
          ))}
        </div>
        <motion.div
          initial={false}
          animate={{ opacity: step >= 1 ? 1 : 0.25, y: step >= 1 ? 0 : 6 }}
          className="relative rounded-2xl border-l-4 border-[#F49426] bg-white p-3 text-sm shadow-sm ring-1 ring-[#E4E4E4]"
        >
          <span className="absolute -top-3 left-6 h-3 w-0.5 bg-[#F49426]" aria-hidden="true" />
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#F49426]">Observation</p>
          <p className="font-medium">{demoEvaluation.observation}</p>
        </motion.div>
        <ul className="grid gap-1.5">
          {demoEvaluation.criteria.map((cr, i) => {
            const v = cand.scores[cr.key];
            return (
              <li key={cr.key} className="grid grid-cols-[1fr_auto] items-center gap-x-3 text-xs">
                <span className="font-semibold">{cr.label}</span>
                <span className="font-extrabold">{v}/10</span>
                <span className="col-span-2 h-1.5 overflow-hidden rounded-full bg-[#E4E4E4]">
                  <motion.span
                    className="block h-full rounded-full"
                    style={{ backgroundColor: v >= 8 ? "#2E7E40" : "#F49426" }}
                    initial={{ width: 0 }}
                    animate={{ width: step >= 2 ? `${v * 10}%` : "0%" }}
                    transition={{ duration: 0.6, delay: i * 0.06 }}
                  />
                </span>
              </li>
            );
          })}
        </ul>
        <motion.div
          initial={false}
          animate={{ opacity: step >= 3 ? 1 : 0, y: step >= 3 ? 0 : 8 }}
          className="rounded-2xl bg-[#FBF8E9] p-3 text-xs"
        >
          <span className="font-bold text-[#272B69]">Suggested follow-up: </span>
          {demoEvaluation.followUp}
        </motion.div>
      </div>
    </ProductFrame>
  );
}

/* 05 ─ Compare candidates */
export function CompareScreen() {
  const [sorted, setSorted] = useState(false);
  useEffect(() => {
    const id = window.setInterval(() => setSorted((s) => !s), 2600);
    return () => window.clearInterval(id);
  }, []);
  const cands = demoCandidates.slice(0, 3);
  const order = sorted ? [...cands].sort((a, b) => b.scores.problemSolving - a.scores.problemSolving) : cands;
  return (
    <ProductFrame title={`Compare · ${demoRole.title}`}>
      <div className="mb-2 flex items-center justify-between text-xs">
        <span className="font-semibold text-[#444748]">Sort by</span>
        <span className="rounded-full bg-[#272B69] px-2.5 py-1 font-bold text-white">{sorted ? "Problem-solving" : "Date invited"}</span>
      </div>
      <motion.ul layout className="grid grid-cols-3 gap-2">
        {order.map((c) => (
          <motion.li key={c.id} layout transition={spring} className="rounded-2xl bg-[#F4F6FA] p-2.5 text-center">
            <Avatar initials={c.initials} colour={c.colour} size={34} />
            <p className="mt-1 truncate text-xs font-extrabold">{c.name.split(" ")[0]}</p>
            <div className="mt-2 space-y-1.5 text-left">
              {demoEvaluation.criteria.slice(0, 3).map((cr) => (
                <div key={cr.key}>
                  <p className="truncate text-[10px] text-[#444748]">{cr.label}</p>
                  <div className="h-1.5 rounded-full bg-[#E4E4E4]">
                    <div className="h-full rounded-full bg-[#F49426]" style={{ width: `${c.scores[cr.key] * 10}%` }} />
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-2 text-[10px] font-bold text-[#272B69]">Assessment {c.assessment}%</p>
            <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-white px-2 py-1 text-[10px] font-bold ring-1 ring-[#E4E4E4]">
              <Play className="h-2.5 w-2.5" aria-hidden="true" /> Answer
            </span>
          </motion.li>
        ))}
      </motion.ul>
      <p className="mt-3 flex items-center gap-1.5 text-[11px] text-[#444748]">
        <RotateCcw className="h-3 w-3" aria-hidden="true" /> Mark any answer to review again with your team.
      </p>
    </ProductFrame>
  );
}

/* 06 ─ Shortlist */
export function ShortlistScreen() {
  const [moved, setMoved] = useState(false);
  const cand = demoCandidates[0];
  useEffect(() => {
    const id = window.setTimeout(() => setMoved(true), 1600);
    return () => window.clearTimeout(id);
  }, []);
  return (
    <ProductFrame title="Recruiter review">
      <div className="flex items-center gap-3">
        <Avatar initials={cand.initials} colour={cand.colour} size={48} />
        <div>
          <p className="text-base font-extrabold">{cand.name}</p>
          <p className="text-xs text-[#444748]">{demoRole.title} · {cand.experience}</p>
        </div>
      </div>
      <dl className="mt-3 grid grid-cols-3 gap-2 text-center">
        {[
          ["Interview", "Reviewed"],
          ["Assessment", `${cand.assessment}%`],
          ["Flags", "None noted"],
        ].map(([k, v]) => (
          <div key={k} className="rounded-2xl bg-[#F4F6FA] p-2">
            <dt className="text-[10px] font-bold uppercase tracking-wider text-[#8A8B8C]">{k}</dt>
            <dd className="text-xs font-extrabold">{v}</dd>
          </div>
        ))}
      </dl>
      <button
        type="button"
        onClick={() => setMoved((m) => !m)}
        aria-pressed={moved}
        className={`mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-bold transition-colors ${
          moved ? "bg-[#2E7E40] text-white" : "bg-[#F49426] text-[#1A1C1E] hover:bg-[#E08218]"
        }`}
      >
        {moved ? <Check className="h-4 w-4" aria-hidden="true" /> : null}
        {moved ? "Moved to shortlist" : "Move to shortlist"}
      </button>
      <AnimatePresence>
        {moved && (
          <motion.p
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-2 text-center text-[11px] font-semibold text-[#444748]"
            role="status"
          >
            Decision recorded by the recruiter, not by AI.
          </motion.p>
        )}
      </AnimatePresence>
    </ProductFrame>
  );
}

export const journeyScreens = [CreateRoleScreen, InviteScreen, InterviewScreen, EvaluateScreen, CompareScreen, ShortlistScreen];
