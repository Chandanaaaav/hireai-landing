"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Link2,
  Mail,
  MapPin,
  MessageSquare,
  Mic,
  Pause,
  Play,
  ScanFace,
  Search,
  Sparkles,
  Undo2,
  Video,
} from "lucide-react";
import {
  chapterCandidates,
  storyCandidate,
  storyRole,
} from "@/data/laptopJourney";

interface LaptopScreensProps {
  chapterIndex: number; // 0 = Hero ambient state, 1..8 = Chapters 01..08
  shortlistedIds: string[];
  onToggleShortlist: (candidateId: string) => void;
  onUndoShortlist: (candidateId: string) => void;
  onJumpToChapter: (chapter: number) => void;
}

function AudioWaveform({ active }: { active: boolean }) {
  const heights = [28, 52, 76, 42, 88, 64, 92, 50, 74, 38, 84, 58, 70, 34, 62, 80, 46, 72, 40, 56, 78, 48, 66, 36];
  return (
    <div className="flex h-9 items-center gap-[3px]" aria-hidden="true">
      {heights.map((h, i) => (
        <motion.span
          key={i}
          className="w-[3px] rounded-full bg-[#F49426]"
          animate={
            active
              ? {
                  height: [`${Math.max(22, h * 0.45)}%`, `${h}%`, `${Math.max(24, h * 0.55)}%`],
                }
              : { height: `${Math.max(22, h * 0.4)}%` }
          }
          transition={{
            duration: 0.7 + (i % 5) * 0.14,
            repeat: active ? Infinity : 0,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

export function LaptopScreens({
  chapterIndex,
  shortlistedIds,
  onToggleShortlist,
  onUndoShortlist,
}: LaptopScreensProps) {
  const [selectedQuestionId, setSelectedQuestionId] = useState(storyRole.questions[0].id);
  const [invitesSent, setInvitesSent] = useState(true);
  const [isPlayingInterview, setIsPlayingInterview] = useState(true);
  const [activeSegmentId, setActiveSegmentId] = useState(storyCandidate.transcriptSegments[0].id);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCompareId, setSelectedCompareId] = useState("ananya");
  const [activeObservationId, setActiveObservationId] = useState<string | null>(
    storyCandidate.evidenceObservations[0].id
  );

  const [speakingFrame, setSpeakingFrame] = useState(false);
  useEffect(() => {
    if (chapterIndex < 3 || chapterIndex > 5 || !isPlayingInterview) return;
    const id = window.setInterval(() => setSpeakingFrame((prev) => !prev), 950);
    return () => window.clearInterval(id);
  }, [chapterIndex, isPlayingInterview]);

  const activeChapter = Math.max(1, Math.min(8, chapterIndex || 1));
  const isAnanyaShortlisted = shortlistedIds.includes("ananya");
  const selectedCompare =
    chapterCandidates.find((c) => c.id === selectedCompareId) ?? chapterCandidates[0];

  const renderTopChrome = (label: string, badge: string) => (
    <div className="flex shrink-0 items-center justify-between border-b border-[#E4E4E4] bg-white px-4 py-2 text-xs">
      <div className="flex items-center gap-2.5">
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-[#EB9288]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#F9D460]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#7DCA86]" />
        </span>
        <span className="h-3.5 w-px bg-[#E4E4E4]" aria-hidden="true" />
        <span className="font-display text-xs tracking-tight text-[#272B69]">HIREAI</span>
        <span className="hidden text-[#8A8B8C] sm:inline">· {label}</span>
      </div>
      <span className="rounded-full bg-[#FBF8E9] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#272B69] ring-1 ring-[#F49426]/40">
        {badge}
      </span>
    </div>
  );

  return (
    <div className="flex h-full w-full flex-col overflow-hidden bg-[#F4F6FA] text-[#1A1C1E]">
      {renderTopChrome(
        activeChapter === 1
          ? "Role Builder · Data Analyst"
          : activeChapter === 2
            ? "Candidate Invitations"
            : activeChapter === 3
              ? "AI Video Interview · Sample"
              : activeChapter === 4
                ? "Live Proctoring · Activity Log"
                : activeChapter === 5
                  ? "Interview Transcription"
                  : activeChapter === 6
                    ? "AI-Assisted Evaluation"
                    : activeChapter === 7
                      ? "Smart Shortlisting"
                      : "Workflow Connected",
        `Chapter 0${activeChapter} · Sample Demo`
      )}

      <div className="relative flex flex-1 flex-col overflow-y-auto p-3 sm:p-4">
        <AnimatePresence mode="wait">
          {/* CHAPTER 01: CREATE A JOB */}
          {activeChapter === 1 && (
            <motion.div
              key="ch1"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25 }}
              className="grid flex-1 gap-3 md:grid-cols-12"
            >
              <div className="flex flex-col justify-between rounded-2xl border border-[#E4E4E4] bg-white p-3.5 md:col-span-5">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#F49426]">
                    NEW REQUISITION
                  </p>
                  <div className="mt-2.5 space-y-2.5">
                    <div className="rounded-xl bg-[#F4F6FA] px-3 py-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#8A8B8C]">
                        Job Title
                      </span>
                      <p className="text-sm font-extrabold text-[#1A1C1E]">{storyRole.title}</p>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="rounded-xl bg-[#F4F6FA] px-3 py-2">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#8A8B8C]">
                          Experience
                        </span>
                        <p className="text-xs font-bold text-[#1A1C1E]">{storyRole.experience}</p>
                      </div>
                      <div className="rounded-xl bg-[#F4F6FA] px-3 py-2">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#8A8B8C]">
                          Location
                        </span>
                        <p className="flex items-center gap-1 text-xs font-bold text-[#1A1C1E]">
                          <MapPin className="h-3 w-3 text-[#F49426]" />
                          {storyRole.location}
                        </p>
                      </div>
                    </div>
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#8A8B8C]">
                        Required Skills
                      </span>
                      <div className="mt-1.5 flex flex-wrap gap-1.5">
                        {storyRole.skills.map((skill) => (
                          <span
                            key={skill}
                            className="rounded-full bg-[#272B69] px-2.5 py-1 text-[11px] font-bold text-[#FBF8E9]"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="mt-3 rounded-xl bg-[#FBF8E9] px-3 py-2 text-[11px] font-semibold text-[#1A1C1E] ring-1 ring-[#F49426]/30">
                  Window: 5 Days · Browser video &amp; audio interview ready
                </div>
              </div>

              <div className="flex flex-col justify-between rounded-2xl border border-[#E4E4E4] bg-white p-3.5 md:col-span-7">
                <div>
                  <div className="flex items-center justify-between">
                    <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#272B69]">
                      STRUCTURED INTERVIEW QUESTIONS
                    </p>
                    <span className="rounded-full bg-[#7DCA86]/25 px-2.5 py-0.5 text-[10px] font-bold text-[#1A1C1E]">
                      3 Questions Selected
                    </span>
                  </div>
                  <div className="mt-2.5 space-y-2">
                    {storyRole.questions.map((q, idx) => {
                      const active = selectedQuestionId === q.id;
                      return (
                        <button
                          key={q.id}
                          type="button"
                          onClick={() => setSelectedQuestionId(q.id)}
                          className={`w-full rounded-xl border p-2.5 text-left transition-all ${
                            active
                              ? "border-[#F49426] bg-[#FBF8E9] shadow-sm"
                              : "border-[#E4E4E4] bg-[#FAFAFA] hover:bg-[#F4F6FA]"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2 text-[10px] font-bold uppercase tracking-wider">
                            <span className="text-[#272B69]">
                              Q0{idx + 1} · {q.competency}
                            </span>
                            <span className="text-[#8A8B8C]">{q.timeLimit}</span>
                          </div>
                          <p className="mt-1 text-xs font-bold leading-snug text-[#1A1C1E] sm:text-[13px]">
                            “{q.prompt}”
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>
                <p className="mt-2 text-[11px] text-[#8A8B8C]">
                  Click any question above to preview competency tags and time limit.
                </p>
              </div>
            </motion.div>
          )}

          {/* CHAPTER 02: INVITE CANDIDATES */}
          {activeChapter === 2 && (
            <motion.div
              key="ch2"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25 }}
              className="flex flex-1 flex-col justify-between gap-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-[#1A1C1E] px-4 py-2.5 text-[#FBF8E9]">
                <div className="flex items-center gap-2 text-xs">
                  <Link2 className="h-4 w-4 text-[#F49426]" />
                  <span className="font-bold">Data Analyst · Bengaluru</span>
                  <span className="text-[#A3A5A8]">· Unique browser links</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-white/10 px-2.5 py-1 text-[10px] font-semibold">
                    {invitesSent ? "4 Invitations sent · Simulated" : "Ready to send"}
                  </span>
                  <button
                    type="button"
                    onClick={() => setInvitesSent((s) => !s)}
                    className="rounded-full bg-[#F49426] px-3 py-1 text-[11px] font-bold text-[#1A1C1E] hover:bg-[#E08218]"
                  >
                    {invitesSent ? "Replay Send" : "Send 4 Invites"}
                  </button>
                </div>
              </div>

              <div className="grid flex-1 gap-2.5 sm:grid-cols-2">
                {chapterCandidates.map((cand, index) => {
                  const isFocus = cand.id === "ananya";
                  return (
                    <motion.div
                      key={cand.id}
                      initial={{ opacity: 0, scale: 0.97 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.05 }}
                      className={`flex items-center gap-3 rounded-2xl border p-3.5 ${
                        isFocus
                          ? "border-[#F49426] bg-[#FBF8E9] shadow-sm"
                          : "border-[#E4E4E4] bg-white"
                      }`}
                    >
                      <img
                        src={cand.portrait}
                        alt={cand.name}
                        className="h-14 w-14 shrink-0 rounded-full object-cover object-top ring-2 ring-[#F49426]/40"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <p className="truncate text-sm font-extrabold text-[#1A1C1E]">{cand.name}</p>
                          <span
                            className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                              cand.initialStatus === "Candidate ready"
                                ? "bg-[#7DCA86]/40 text-[#1A1C1E]"
                                : cand.initialStatus === "Interview link opened"
                                  ? "bg-[#F9D460]/70 text-[#1A1C1E]"
                                  : "bg-[#F4F6FA] text-[#272B69]"
                            }`}
                          >
                            {invitesSent ? cand.initialStatus : "Queued"}
                          </span>
                        </div>
                        <p className="mt-0.5 truncate font-mono text-[11px] text-[#444748]">{cand.linkSlug}</p>
                        <div className="mt-1.5 flex items-center gap-3 text-[11px] font-semibold text-[#444748]">
                          {cand.channel.includes("Email") && (
                            <span className="inline-flex items-center gap-1">
                              <Mail className="h-3 w-3 text-[#272B69]" /> Email
                            </span>
                          )}
                          {cand.channel.includes("WhatsApp") && (
                            <span className="inline-flex items-center gap-1">
                              <MessageSquare className="h-3 w-3 text-[#2E7E40]" /> WhatsApp
                            </span>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* CHAPTER 03: AI VIDEO INTERVIEW */}
          {activeChapter === 3 && (
            <motion.div
              key="ch3"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="grid flex-1 gap-3 md:grid-cols-12"
            >
              <div className="relative flex flex-col overflow-hidden rounded-2xl bg-[#1A1C1E] md:col-span-7">
                <div className="relative flex-1 overflow-hidden">
                  <motion.img
                    src={speakingFrame ? storyCandidate.speakingPortrait : storyCandidate.portrait}
                    alt={`${storyCandidate.name} answering interview question`}
                    animate={isPlayingInterview ? { scale: [1.0, 1.015, 1.0] } : { scale: 1 }}
                    transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                    className="h-full w-full object-cover object-top"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent p-3.5 text-white">
                    <div className="flex items-center justify-between gap-2 text-[11px]">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-black/55 px-3 py-1 font-bold uppercase tracking-wider text-[#FBF8E9]">
                        <span className="h-2 w-2 animate-pulse rounded-full bg-[#F49426]" />
                        Recorded Response · {storyCandidate.name}
                      </span>
                      <span className="font-mono text-[#D0D2D4]">Q 01 / 03 · 00:34</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col justify-between gap-2.5 rounded-2xl border border-[#E4E4E4] bg-white p-3.5 md:col-span-5">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#F49426]">
                    INTERVIEW PROMPT
                  </span>
                  <p className="mt-1 text-sm font-extrabold leading-snug text-[#1A1C1E]">
                    “{storyCandidate.question}”
                  </p>

                  <div className="mt-3 rounded-xl bg-[#1A1C1E] p-3 text-[#FBF8E9]">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#7DCA86]">
                        <Mic className="h-3.5 w-3.5" /> Mic active
                      </div>
                      <button
                        type="button"
                        onClick={() => setIsPlayingInterview((p) => !p)}
                        className="inline-flex items-center gap-1 rounded-full bg-[#F49426] px-2.5 py-1 text-[10px] font-bold text-[#1A1C1E]"
                      >
                        {isPlayingInterview ? (
                          <>
                            <Pause className="h-3 w-3" /> Pause
                          </>
                        ) : (
                          <>
                            <Play className="h-3 w-3" /> Play
                          </>
                        )}
                      </button>
                    </div>
                    <div className="mt-2">
                      <AudioWaveform active={isPlayingInterview} />
                    </div>
                  </div>
                </div>

                <div className="rounded-xl bg-[#FBF8E9] p-3 ring-1 ring-[#F49426]/35">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#272B69]">
                    LIVE TRANSCRIPT CAPTURE
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#1A1C1E]">
                    “{storyCandidate.answer}”
                  </p>
                </div>
              </div>
            </motion.div>
          )}

          {/* CHAPTER 04: LIVE PROCTORING */}
          {activeChapter === 4 && (
            <motion.div
              key="ch4"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25 }}
              className="grid flex-1 gap-3 md:grid-cols-12"
            >
              <div className="relative flex flex-col overflow-hidden rounded-2xl bg-[#1A1C1E] md:col-span-6">
                <div className="relative flex-1">
                  <img
                    src={storyCandidate.portrait}
                    alt={storyCandidate.name}
                    className="h-full w-full object-cover object-top"
                  />
                  <div
                    className="pointer-events-none absolute left-1/2 top-8 h-28 w-28 -translate-x-1/2 rounded-2xl border-2 border-dashed border-[#7DCA86]/80"
                    aria-hidden="true"
                  />
                  <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-black/65 px-3 py-1 text-[10px] font-bold text-[#7DCA86]">
                    <ScanFace className="h-3.5 w-3.5" />
                    Face presence confirmed
                  </span>
                </div>
              </div>

              <div className="flex flex-col justify-between rounded-2xl border border-[#E4E4E4] bg-white p-3.5 md:col-span-6">
                <div className="space-y-2.5">
                  <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#272B69]">
                    INTERVIEW ACTIVITY LOG · HUMAN REVIEW
                  </p>

                  <div className="rounded-xl border border-[#F49426]/60 bg-[#FBF8E9] p-3">
                    <div className="flex items-start gap-2">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#F49426]" />
                      <div>
                        <p className="text-xs font-extrabold text-[#1A1C1E]">
                          Browser tab changed — review recommended.
                        </p>
                        <p className="mt-0.5 text-[11px] text-[#444748]">
                          Timestamp 00:42 · Logged as context for the hiring team; carries no automatic penalty.
                        </p>
                      </div>
                    </div>
                  </div>

                  <ul className="space-y-2 text-xs">
                    <li className="flex items-center justify-between rounded-xl bg-[#F4F6FA] px-3 py-2.5">
                      <span className="font-semibold text-[#1A1C1E]">Face presence detection</span>
                      <span className="rounded-full bg-[#7DCA86]/35 px-2.5 py-0.5 text-[10px] font-bold text-[#1A1C1E]">
                        Continuous
                      </span>
                    </li>
                    <li className="flex items-center justify-between rounded-xl bg-[#F4F6FA] px-3 py-2.5">
                      <span className="font-semibold text-[#1A1C1E]">Browser tab activity</span>
                      <span className="rounded-full bg-[#F9D460]/70 px-2.5 py-0.5 text-[10px] font-bold text-[#1A1C1E]">
                        1 event · Review
                      </span>
                    </li>
                    <li className="flex items-center justify-between rounded-xl bg-[#F4F6FA] px-3 py-2.5">
                      <span className="font-semibold text-[#1A1C1E]">Audio &amp; mic check</span>
                      <span className="rounded-full bg-[#7DCA86]/35 px-2.5 py-0.5 text-[10px] font-bold text-[#1A1C1E]">
                        Verified
                      </span>
                    </li>
                  </ul>
                </div>

                <p className="text-[11px] text-[#8A8B8C]">
                  Recruiters always interpret context directly alongside the video recording.
                </p>
              </div>
            </motion.div>
          )}

          {/* CHAPTER 05: INTERVIEW TRANSCRIPTION */}
          {activeChapter === 5 && (
            <motion.div
              key="ch5"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25 }}
              className="grid flex-1 gap-3 md:grid-cols-12"
            >
              <div className="flex flex-col justify-between rounded-2xl bg-[#1A1C1E] p-3 text-[#FBF8E9] md:col-span-5">
                <div className="relative flex-1 overflow-hidden rounded-xl">
                  <img
                    src={speakingFrame ? storyCandidate.speakingPortrait : storyCandidate.portrait}
                    alt={storyCandidate.name}
                    className="h-full w-full object-cover object-top"
                  />
                  <span className="absolute bottom-2.5 left-2.5 rounded-full bg-black/75 px-2.5 py-1 font-mono text-[10px] font-bold text-[#F49426]">
                    Synced Moment ·{" "}
                    {storyCandidate.transcriptSegments.find((s) => s.id === activeSegmentId)?.time ?? "00:08"}
                  </span>
                </div>
                <div className="mt-2.5 flex items-center gap-2 rounded-xl bg-white/10 px-3 py-2">
                  <Video className="h-3.5 w-3.5 text-[#F49426]" />
                  <span className="text-[11px] font-semibold">Click any transcript row to jump video</span>
                </div>
              </div>

              <div className="flex flex-col justify-between space-y-2 rounded-2xl border border-[#E4E4E4] bg-white p-3.5 md:col-span-7">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 rounded-xl border border-[#E4E4E4] bg-[#FAFAFA] px-3 py-2">
                    <Search className="h-3.5 w-3.5 text-[#8A8B8C]" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search transcript (e.g. region, complete)..."
                      aria-label="Search interview transcript"
                      className="w-full bg-transparent text-xs text-[#1A1C1E] placeholder:text-[#8A8B8C] focus:outline-none"
                    />
                  </div>

                  <div className="space-y-2">
                    {storyCandidate.transcriptSegments
                      .filter((seg) =>
                        searchQuery.trim()
                          ? seg.text.toLowerCase().includes(searchQuery.toLowerCase())
                          : true
                      )
                      .map((seg) => {
                        const active = activeSegmentId === seg.id;
                        return (
                          <button
                            key={seg.id}
                            type="button"
                            onClick={() => setActiveSegmentId(seg.id)}
                            className={`flex w-full items-start gap-2.5 rounded-xl border p-3 text-left transition-colors ${
                              active
                                ? "border-[#F49426] bg-[#FBF8E9]"
                                : "border-[#E4E4E4] bg-[#FAFAFA] hover:bg-[#F4F6FA]"
                            }`}
                          >
                            <span className="mt-0.5 shrink-0 rounded-md bg-[#272B69] px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#FBF8E9]">
                              {seg.time}
                            </span>
                            <span className="text-xs leading-relaxed text-[#1A1C1E]">{seg.text}</span>
                          </button>
                        );
                      })}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* CHAPTER 06: AI-ASSISTED EVALUATION */}
          {activeChapter === 6 && (
            <motion.div
              key="ch6"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25 }}
              className="grid flex-1 gap-3 md:grid-cols-12"
            >
              <div className="flex flex-col justify-between space-y-2 rounded-2xl border border-[#E4E4E4] bg-white p-3.5 md:col-span-6">
                <div className="flex items-center gap-2.5 border-b border-[#E4E4E4] pb-2.5">
                  <img
                    src={storyCandidate.portrait}
                    alt={storyCandidate.name}
                    className="h-10 w-10 rounded-full object-cover object-top"
                  />
                  <div>
                    <p className="text-xs font-extrabold text-[#1A1C1E]">
                      {storyCandidate.name} · Structured Criteria
                    </p>
                    <p className="text-[11px] text-[#444748]">Evidence-linked evaluation notes</p>
                  </div>
                </div>

                <div className="space-y-2">
                  {storyCandidate.evaluationCriteria.map((item) => (
                    <div key={item.label} className="rounded-xl bg-[#F4F6FA] px-3 py-2">
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="font-bold text-[#1A1C1E]">{item.label}</span>
                        <span className="font-semibold text-[#272B69]">{item.band}</span>
                      </div>
                      <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[#E4E4E4]">
                        <div
                          className="h-full rounded-full bg-[#7DCA86]"
                          style={{ width: `${item.fill}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-col justify-between space-y-2 rounded-2xl border border-[#E4E4E4] bg-white p-3.5 md:col-span-6">
                <div className="space-y-2">
                  <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#F49426]">
                    SELECT OBSERVATION FOR TRANSCRIPT EVIDENCE
                  </p>

                  {storyCandidate.evidenceObservations.map((obs) => {
                    const selected = activeObservationId === obs.id;
                    const seg = storyCandidate.transcriptSegments.find((s) => s.id === obs.segmentId);
                    return (
                      <button
                        key={obs.id}
                        type="button"
                        onClick={() => setActiveObservationId(obs.id)}
                        className={`w-full rounded-xl border p-3 text-left transition-colors ${
                          selected ? "border-[#F49426] bg-[#FBF8E9]" : "border-[#E4E4E4] bg-[#FAFAFA]"
                        }`}
                      >
                        <span className="rounded-full bg-[#272B69] px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white">
                          {obs.tag}
                        </span>
                        <p className="mt-1 text-xs font-extrabold text-[#1A1C1E]">{obs.headline}</p>
                        {selected && seg && (
                          <p className="mt-1.5 rounded-lg bg-white px-2.5 py-1.5 text-[11px] text-[#444748] ring-1 ring-[#E4E4E4]">
                            [{seg.time}] “{seg.text}”
                          </p>
                        )}
                      </button>
                    );
                  })}
                </div>

                <div className="rounded-xl bg-[#1A1C1E] p-3 text-[#FBF8E9]">
                  <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#F49426]">
                    <Sparkles className="h-3 w-3" /> Suggested follow-up for next round
                  </p>
                  <p className="mt-1 text-xs font-semibold">“{storyCandidate.suggestedFollowUp}”</p>
                </div>
              </div>
            </motion.div>
          )}

          {/* CHAPTER 07: SMART SHORTLISTING */}
          {activeChapter === 7 && (
            <motion.div
              key="ch7"
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="flex flex-1 flex-col justify-between gap-3"
            >
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {chapterCandidates.map((cand, idx) => {
                  const selected = selectedCompare.id === cand.id;
                  const shortlisted = shortlistedIds.includes(cand.id);
                  const arcShift = idx === 1 || idx === 2 ? "sm:-translate-y-1.5" : "sm:translate-y-1";
                  return (
                    <button
                      key={cand.id}
                      type="button"
                      onClick={() => setSelectedCompareId(cand.id)}
                      className={`group relative flex flex-col items-center rounded-2xl border p-3 text-center transition-all ${arcShift} ${
                        selected
                          ? "border-[#F49426] bg-[#FBF8E9] shadow-md"
                          : "border-[#E4E4E4] bg-white hover:bg-[#F4F6FA]"
                      }`}
                    >
                      <img
                        src={cand.portrait}
                        alt={cand.name}
                        className="h-14 w-14 rounded-full object-cover object-top ring-2 ring-[#E4E4E4] group-hover:ring-[#F49426]"
                      />
                      <p className="mt-2 truncate text-xs font-extrabold text-[#1A1C1E]">{cand.name}</p>
                      <p className="text-[10px] text-[#444748]">{cand.location}</p>
                      {shortlisted && (
                        <span className="mt-1.5 inline-flex items-center gap-0.5 rounded-full bg-[#7DCA86] px-2 py-0.5 text-[9px] font-bold text-[#1A1C1E]">
                          <Check className="h-2.5 w-2.5" /> Shortlisted
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-col justify-between gap-3 rounded-2xl border border-[#E4E4E4] bg-white p-4 sm:flex-row sm:items-center">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-sm font-extrabold text-[#1A1C1E]">{selectedCompare.name}</p>
                    <span className="rounded-full bg-[#F4F6FA] px-2.5 py-0.5 text-[10px] font-bold text-[#272B69]">
                      {selectedCompare.assessmentCheck}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[#444748]">{selectedCompare.evaluationSummary}</p>
                  <p className="mt-2 rounded-xl bg-[#FAFAFA] px-3 py-2 text-[11px] italic text-[#1A1C1E]">
                    “{selectedCompare.responseExcerpt}”
                  </p>
                </div>

                <div className="flex shrink-0 flex-col gap-1.5 sm:items-end">
                  {shortlistedIds.includes(selectedCompare.id) ? (
                    <>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#7DCA86] px-4 py-2 text-xs font-extrabold text-[#1A1C1E]">
                        <CheckCircle2 className="h-4 w-4" /> Candidate added to shortlist
                      </span>
                      <button
                        type="button"
                        onClick={() => onUndoShortlist(selectedCompare.id)}
                        className="inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-bold text-[#444748] hover:bg-[#EFEFEF] hover:text-[#1A1C1E]"
                      >
                        <Undo2 className="h-3.5 w-3.5" /> Undo selection
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onToggleShortlist(selectedCompare.id)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#F49426] px-4 py-2 text-xs font-bold text-[#1A1C1E] transition-colors hover:bg-[#E08218]"
                    >
                      <span>Add to Shortlist →</span>
                    </button>
                  )}
                  <span className="text-[10px] text-[#8A8B8C]">Recruiter controls final shortlist</span>
                </div>
              </div>
            </motion.div>
          )}

          {/* CHAPTER 08: COMPLETE THE JOURNEY */}
          {activeChapter === 8 && (
            <motion.div
              key="ch8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-1 flex-col justify-between gap-3 rounded-2xl bg-[#1A1C1E] p-4 text-[#FBF8E9]"
            >
              <div className="flex items-center justify-between gap-2">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#F49426]">
                    WORKFLOW COMPLETE · DATA ANALYST
                  </p>
                  <p className="mt-0.5 text-base font-extrabold">From Application to Shortlist</p>
                </div>
                <span className="rounded-full bg-[#7DCA86] px-3 py-1 text-xs font-extrabold text-[#1A1C1E]">
                  {isAnanyaShortlisted ? "Ananya Rao · SHORTLISTED" : "Ready for Final Decision"}
                </span>
              </div>

              <div className="grid gap-2.5 sm:grid-cols-4">
                {[
                  { label: "01 Job Created", val: "Data Analyst" },
                  { label: "02 Invited", val: "4 Links Sent" },
                  { label: "03–06 Reviewed", val: "Video + Transcript" },
                  { label: "07–08 Shortlist", val: isAnanyaShortlisted ? "Confirmed" : "Awaiting Review" },
                ].map((s) => (
                  <div key={s.label} className="rounded-xl bg-white/10 p-3">
                    <p className="text-[10px] font-bold text-[#F49426]">{s.label}</p>
                    <p className="mt-0.5 text-xs font-bold">{s.val}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
