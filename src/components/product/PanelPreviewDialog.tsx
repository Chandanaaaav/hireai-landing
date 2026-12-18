"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, X } from "lucide-react";
import { FeaturePreview } from "./FeaturePreview";
import { CreateRoleScreen, ShortlistScreen } from "./JourneyScreens";
import type { PanelKind } from "@/data/journey";

const panelInfo: Record<PanelKind, { title: string; body: string; href: string; render: () => React.ReactNode }> = {
  profile: { title: "Candidate profile", body: "Each candidate's details, skills and interview status in one card.", href: "/features/resume-processing", render: () => <FeaturePreview kind="resume" /> },
  resume: { title: "Resume preview", body: "Supported resume details are extracted to reduce manual data entry.", href: "/features/resume-processing", render: () => <FeaturePreview kind="resume" /> },
  interview: { title: "AI interview screen", body: "Candidates answer on camera in their browser — no downloads.", href: "/features/ai-video-interviews", render: () => <FeaturePreview kind="video" /> },
  question: { title: "Interview questions", body: "Questions are tailored to the role's skills. Review and edit them before sending.", href: "/how-it-works", render: () => <CreateRoleScreen /> },
  waveform: { title: "Audio response", body: "Spoken answers are captured and turned into searchable text.", href: "/features/interview-transcription", render: () => <FeaturePreview kind="transcription" /> },
  assessment: { title: "Assessment interface", body: "Role-specific skills tested through supported question formats.", href: "/features/online-assessments", render: () => <FeaturePreview kind="assessment" /> },
  transcript: { title: "Interview transcript", body: "Search across answers and jump to the moment that matters.", href: "/features/interview-transcription", render: () => <FeaturePreview kind="transcription" /> },
  evaluation: { title: "Evaluation report", body: "Observations linked to the part of the answer they came from.", href: "/features/ai-candidate-evaluation", render: () => <FeaturePreview kind="evaluation" /> },
  comparison: { title: "Skill comparison", body: "Candidates side by side on the same criteria.", href: "/features/smart-shortlisting", render: () => <FeaturePreview kind="shortlisting" /> },
  dashboard: { title: "Recruiter dashboard", body: "Invitations, completions and reviews across a hiring campaign.", href: "/features/bulk-recruitment", render: () => <FeaturePreview kind="bulk" /> },
  shortlist: { title: "Shortlisted candidate", body: "The recruiter — not the AI — decides who moves forward.", href: "/features/smart-shortlisting", render: () => <ShortlistScreen /> },
  analytics: { title: "Recruitment analytics", body: "Follow progress across every stage of a campaign.", href: "/features/bulk-recruitment", render: () => <FeaturePreview kind="bulk" /> },
  invite: { title: "Interview invitation", body: "One personalised link for every candidate.", href: "/features/personalised-interview-links", render: () => <FeaturePreview kind="invites" /> },
};

export function PanelPreviewDialog({ kind, onClose }: { kind: PanelKind | null; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const returnFocus = useRef<Element | null>(null);

  useEffect(() => {
    if (!kind) return;
    returnFocus.current = document.activeElement;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      (returnFocus.current as HTMLElement | null)?.focus?.();
    };
  }, [kind, onClose]);

  const info = kind ? panelInfo[kind] : null;

  return (
    <AnimatePresence>
      {info && (
        <motion.div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[#1A1C1E]/70 p-4 backdrop-blur-[2px]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="panel-preview-title"
            className="relative w-full max-w-lg rounded-[30px] bg-[#FAFAFA] p-5 sm:p-7"
            initial={{ y: 40, scale: 0.94, rotateX: 8 }}
            animate={{ y: 0, scale: 1, rotateX: 0 }}
            exit={{ y: 20, scale: 0.97, opacity: 0 }}
            transition={{ type: "spring", stiffness: 240, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white ring-1 ring-[#E4E4E4] hover:bg-[#EFEFEF]"
              aria-label="Close preview"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
            <p className="eyebrow">Product preview</p>
            <h2 id="panel-preview-title" className="font-display mt-1 pr-12 text-2xl text-[#1A1C1E]">
              {info.title}
            </h2>
            <p className="mt-1 text-sm text-[#444748]">{info.body}</p>
            <div className="mt-4">{info.render()}</div>
            <Link href={info.href} onClick={onClose} className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#272B69] hover:text-[#F49426]">
              Learn more <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
