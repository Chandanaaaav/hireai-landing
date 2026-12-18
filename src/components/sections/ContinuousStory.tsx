"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, m } from "framer-motion";
import {
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  FastForward,
  Pause,
  Play,
  RotateCcw,
  Send,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { GalleryStage } from "@/components/three/GalleryStage";
import { setSkip3D, useExperienceMode } from "@/components/three/useExperience";
import { siteConfig } from "@/config/site";
import {
  DEMO_LABEL,
  demoCandidates,
  demoEvaluation,
  demoInterview,
  demoRole,
  journeyScenes,
} from "@/data/journey";

const TOTAL_CHAPTERS = journeyScenes.length;

function renderHighlightedHeading(heading: string, highlightWord: string) {
  const idx = heading.indexOf(highlightWord);
  if (idx === -1) return heading;
  const before = heading.slice(0, idx);
  const after = heading.slice(idx + highlightWord.length);
  return (
    <>
      {before}
      <span className="text-[#F49426]">{highlightWord}</span>
      {after}
    </>
  );
}

/**
 * Composed initial Chapter 01 backdrop displayed immediately before WebGL initializes
 * so frames at 0ms already show Ananya's framed interview left-of-centre + recruiter + dark space right.
 */
function InitialComposedBackdrop({ visible }: { visible: boolean }) {
  if (!visible) return null;
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden bg-[#0D0E12]"
      aria-hidden="true"
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(62% 72% at 32% 52%, rgba(244, 148, 38, 0.14) 0%, rgba(13, 14, 18, 0) 70%)",
        }}
      />
      <div className="mx-auto flex h-full max-w-[1400px] items-center px-6 lg:px-10">
        <div className="relative w-full max-w-[540px] overflow-hidden rounded-[22px] border border-white/15 bg-[#16181C] shadow-[0_30px_90px_rgba(0,0,0,0.75)]">
          <div className="relative aspect-[16/10] w-full">
            <img
              src="/people/ananya-interview.jpg"
              alt=""
              className="h-full w-full object-cover object-top opacity-95"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0D0E12] via-[#0D0E12]/35 to-transparent" />
            <div className="absolute left-4 top-4 rounded-full bg-[#16181C]/80 px-3 py-1 text-[11px] font-bold text-[#F49426]">
              {DEMO_LABEL} · {demoRole.title}
            </div>
            <div className="absolute bottom-4 left-4 right-4">
              <p className="text-lg font-extrabold text-[#FBF8E9]">Ananya Rao</p>
              <p className="mt-0.5 text-xs text-[#E4E4E4]">
                “{demoInterview.question}”
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ContinuousStory() {
  const experience = useExperienceMode();
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);
  const chapterRef = useRef(0);
  const wipeRef = useRef(0);

  const [chapter, setChapter] = useState(0);
  const [showSampleQuestion, setShowSampleQuestion] = useState(false);
  const [invitesSent, setInvitesSent] = useState(false);
  const [ananyaOpened, setAnanyaOpened] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeTranscriptIdx, setActiveTranscriptIdx] = useState(0);
  const [activeObsId, setActiveObsId] = useState<string>("data-quality");
  const [shortlisted, setShortlisted] = useState(false);

  const storyStateRef = useRef({
    showQuestionModal: false,
    invitesSent: false,
    ananyaOpened: false,
    activeObsId: "data-quality" as string | null,
    shortlisted: false,
    isPlaying: false,
    activeTranscriptIdx: 0,
  });

  useEffect(() => {
    storyStateRef.current = {
      showQuestionModal: showSampleQuestion,
      invitesSent,
      ananyaOpened,
      activeObsId,
      shortlisted,
      isPlaying,
      activeTranscriptIdx,
    };
  }, [
    showSampleQuestion,
    invitesSent,
    ananyaOpened,
    activeObsId,
    shortlisted,
    isPlaying,
    activeTranscriptIdx,
  ]);

  // Native scroll listener binding camera progress smoothly with zero wheel-trapping
  useEffect(() => {
    if (experience === "static") return;

    let raf = 0;
    const sync = () => {
      raf = 0;
      const el = trackRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const maxScroll = Math.max(1, el.offsetHeight - window.innerHeight);
      const raw = Math.min(1, Math.max(0, -rect.top / maxScroll));
      progressRef.current = raw;

      const scaled = raw * (TOTAL_CHAPTERS - 1);
      const idx = Math.min(TOTAL_CHAPTERS - 1, Math.max(0, Math.round(scaled)));
      chapterRef.current = idx;
      if (idx !== 3 && idx !== 4) {
        setIsPlaying(false);
      }

      // Narrow vertical wipe progress inside Chapter 06 entry [4.45 -> 4.95]
      const wipe = Math.min(1, Math.max(0, (scaled - 4.45) / 0.48));
      wipeRef.current = wipe;

      setChapter((prev) => (prev === idx ? prev : idx));

      // Natural scroll progression in Chapter 03 can advance invitations if visitor scrolls through
      if (scaled >= 2.02) {
        setInvitesSent(true);
      }
      if (scaled >= 2.18) {
        setAnanyaOpened(true);
      }
    };

    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(sync);
    };

    sync();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [experience]);

  const isActiveAudioChapter = chapter === 3 || chapter === 4;
  // Chapter 04 live synchronized speech / transcript playback (optional audio + timed highlight)
  useEffect(() => {
    if (!isPlaying || !isActiveAudioChapter) {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
      return;
    }

    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      try {
        window.speechSynthesis.cancel();
        const utt = new SpeechSynthesisUtterance(demoInterview.answerFull);
        utt.rate = 0.98;
        utt.pitch = 1.04;
        utt.onend = () => setIsPlaying(false);
        utt.onerror = () => {
          /* Silent fallback timer continues cleanly */
        };
        window.speechSynthesis.speak(utt);
      } catch {
        // Fallback silently to synced caption timer
      }
    }

    const t1 = window.setTimeout(() => setActiveTranscriptIdx(0), 100);
    const t2 = window.setTimeout(() => setActiveTranscriptIdx(1), 2400);
    const t3 = window.setTimeout(() => setActiveTranscriptIdx(2), 5200);
    const tEnd = window.setTimeout(() => {
      setIsPlaying(false);
      setActiveTranscriptIdx(0);
    }, 7600);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(tEnd);
    };
  }, [isPlaying, isActiveAudioChapter]);

  // Manual invitation action in Chapter 03
  const handleSendInvites = useCallback(() => {
    setInvitesSent(true);
    window.setTimeout(() => setAnanyaOpened(true), 550);
  }, []);

  const goToChapter = useCallback(
    (idx: number) => {
      const clamped = Math.max(0, Math.min(TOTAL_CHAPTERS - 1, idx));
      if (experience === "static") {
        document.getElementById(`static-chapter-0${clamped + 1}`)?.scrollIntoView({ behavior: "auto" });
        return;
      }
      const el = trackRef.current;
      if (!el) return;
      const top = el.getBoundingClientRect().top + window.scrollY;
      const maxScroll = Math.max(1, el.offsetHeight - window.innerHeight);
      const targetY = top + (clamped / (TOTAL_CHAPTERS - 1)) * maxScroll;
      window.scrollTo({ top: targetY, behavior: "smooth" });
    },
    [experience],
  );

  // Support deep links like /#chapter-02 on arrival
  useEffect(() => {
    if (typeof window === "undefined") return;
    const hash = window.location.hash;
    const match = /^#chapter-0([1-6])$/.exec(hash);
    if (match) {
      const idx = Number(match[1]) - 1;
      window.setTimeout(() => goToChapter(idx), 80);
    }
  }, [goToChapter]);

  const skipToNextSection = useCallback(() => {
    document
      .getElementById("what-happens-next")
      ?.scrollIntoView({ behavior: experience === "static" ? "auto" : "smooth" });
  }, [experience]);

  const currentScene = journeyScenes[chapter] ?? journeyScenes[0];

  const renderChapterBody = (chIdx: number) => {
    const sc = journeyScenes[chIdx];
    return (
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#F49426]">
            {sc.eyebrow}
          </p>
          {chIdx === 0 && (
            <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#FBF8E9]">
              {DEMO_LABEL}
            </span>
          )}
        </div>

        <h1
          className={`font-display text-[clamp(1.75rem,3.1vw,3.15rem)] leading-[0.98] text-[#FBF8E9]`}
        >
          {renderHighlightedHeading(sc.heading, sc.highlightWord)}
        </h1>

        <p className="text-sm leading-relaxed text-[#D0D2D4] sm:text-base">
          {sc.copy}
        </p>

        {/* Chapter-specific interactive controls & evidence */}
        {chIdx === 0 && (
          <div className="space-y-3 pt-1">
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href={siteConfig.routes.startFree}
                className="inline-flex items-center gap-2 rounded-[40px] bg-[#F49426] px-6 py-3 text-sm font-bold text-[#1A1C1E] transition-colors hover:bg-[#ff9f36]"
              >
                <span>Start for free</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <button
                type="button"
                onClick={() => goToChapter(1)}
                className="inline-flex items-center gap-2 rounded-[40px] border border-white/25 bg-white/5 px-5 py-3 text-sm font-bold text-[#FBF8E9] transition-colors hover:border-white/45 hover:bg-white/10"
              >
                <span>Follow a sample hire</span>
              </button>
            </div>
            <p className="text-xs font-medium text-[#F49426]/90">
              Let’s see how this interview came together.
            </p>
          </div>
        )}

        {chIdx === 1 && (
          <div className="space-y-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
            <div className="flex flex-wrap items-center gap-1.5">
              {demoRole.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full bg-[#272B69] px-2.5 py-1 text-[11px] font-bold text-[#FBF8E9]"
                >
                  {skill}
                </span>
              ))}
            </div>
            <p className="text-xs text-[#D0D2D4]">
              Skills generate 3 focused prompts for {demoRole.title}.
            </p>
            <button
              type="button"
              onClick={() => setShowSampleQuestion((v) => !v)}
              aria-expanded={showSampleQuestion}
              className="inline-flex items-center gap-1.5 rounded-[40px] border border-[#F49426]/60 bg-[#F49426]/10 px-4 py-2 text-xs font-bold text-[#F49426] transition-colors hover:bg-[#F49426] hover:text-[#1A1C1E]"
            >
              <span>{showSampleQuestion ? "Hide sample question" : "Open sample question"}</span>
            </button>
            {showSampleQuestion && (
              <div className="rounded-xl border border-[#F49426]/40 bg-[#181A1E] p-3 text-xs text-[#FBF8E9]">
                <span className="font-bold text-[#F49426]">Question 1: </span>
                “{demoInterview.question}”
              </div>
            )}
          </div>
        )}

        {chIdx === 2 && (
          <div className="space-y-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="font-bold text-[#FBF8E9]">
                {demoCandidates.length} Data Analyst applicants
              </span>
              <span className="text-[#8A8B8C]">Simulated locally</span>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handleSendInvites}
                className={`inline-flex items-center gap-2 rounded-[40px] px-5 py-2.5 text-xs font-bold transition-colors ${
                  invitesSent
                    ? "bg-[#7DCA86] text-[#1A1C1E]"
                    : "bg-[#F49426] text-[#1A1C1E] hover:bg-[#ff9f36]"
                }`}
              >
                {invitesSent ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : <Send className="h-3.5 w-3.5" aria-hidden="true" />}
                <span>{invitesSent ? "4 invitations sent" : "Send 4 invites"}</span>
              </button>
              {ananyaOpened && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF4E3]/10 px-3 py-1.5 text-xs font-semibold text-[#F49426]">
                  Ananya opened her link
                </span>
              )}
            </div>
          </div>
        )}

        {chIdx === 3 && (
          <div className="space-y-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
            <p className="text-xs font-bold text-[#F49426]">
              “{demoInterview.question}”
            </p>
            <div className="space-y-1.5 text-xs leading-relaxed">
              {demoInterview.transcript.slice(0, 2).map((line, i) => {
                const active = isPlaying && activeTranscriptIdx === i;
                return (
                  <p
                    key={line}
                    className={`rounded-lg px-2.5 py-1.5 transition-colors ${
                      active ? "bg-[#F49426]/20 text-[#FBF8E9] font-semibold" : "text-[#D0D2D4]"
                    }`}
                  >
                    <span className="mr-2 font-mono text-[10px] text-[#F49426]">
                      {demoInterview.timestamps[i]}
                    </span>
                    {line}
                  </p>
                );
              })}
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <button
                type="button"
                onClick={() => setIsPlaying((p) => !p)}
                className="inline-flex items-center gap-1.5 rounded-[40px] bg-[#F49426] px-4 py-2 text-xs font-bold text-[#1A1C1E] hover:bg-[#ff9f36]"
              >
                {isPlaying ? <Pause className="h-3.5 w-3.5" aria-hidden="true" /> : <Play className="h-3.5 w-3.5" aria-hidden="true" />}
                <span>{isPlaying ? "Pause response" : "Hear response"}</span>
              </button>
              <span className="inline-flex items-center gap-1 text-[11px] text-[#7DCA86]">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                Single tab · Flag requires human review
              </span>
            </div>
          </div>
        )}

        {chIdx === 4 && (
          <div className="space-y-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
            <p className="text-xs leading-relaxed text-[#FBF8E9]">
              “I’d check for{" "}
              <button
                type="button"
                onClick={() => setActiveObsId("data-quality")}
                className={`border-b-2 border-[#F49426] font-bold transition-colors ${
                  activeObsId === "data-quality" ? "text-[#F49426]" : "text-[#FBF8E9]"
                }`}
              >
                missing orders
              </button>{" "}
              first. Then I’d compare sales by{" "}
              <button
                type="button"
                onClick={() => setActiveObsId("breakdown")}
                className={`rounded px-1.5 py-0.5 font-bold transition-colors ${
                  activeObsId === "breakdown"
                    ? "bg-[#F49426] text-[#1A1C1E]"
                    : "bg-[#FFE3BF]/20 text-[#FFE3BF]"
                }`}
              >
                region and channel
              </button>{" "}
              against the previous month.”
            </p>
            <div className="grid gap-2 sm:grid-cols-2">
              {demoEvaluation.observations.map((obs) => {
                const picked = activeObsId === obs.id;
                return (
                  <button
                    key={obs.id}
                    type="button"
                    onClick={() => setActiveObsId(obs.id)}
                    aria-pressed={picked}
                    className={`rounded-xl border p-2.5 text-left transition-colors ${
                      picked
                        ? "border-[#F49426] bg-[#F49426]/15"
                        : "border-white/10 bg-white/[0.03] hover:border-white/25"
                    }`}
                  >
                    <p className="text-xs font-bold text-[#FBF8E9]">{obs.label}</p>
                    <p className="mt-0.5 text-[11px] text-[#D0D2D4]">{obs.detail}</p>
                  </button>
                );
              })}
            </div>
            <p className="rounded-xl bg-[#181A1E] px-3 py-2 text-xs text-[#D0D2D4]">
              <Sparkles className="mr-1.5 inline h-3.5 w-3.5 text-[#F49426]" aria-hidden="true" />
              Follow-up: <strong className="text-[#FBF8E9]">“{demoEvaluation.followUp}”</strong>
            </p>
          </div>
        )}

        {chIdx === 5 && (
          <div className="space-y-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
            <div className="grid gap-2.5 sm:grid-cols-2">
              <div
                className={`rounded-xl border p-3 ${
                  shortlisted ? "border-[#7DCA86] bg-[#7DCA86]/10" : "border-white/15 bg-[#181A1E]"
                }`}
              >
                <div className="flex items-center gap-2">
                  <img
                    src={demoCandidates[0].avatarSrc}
                    alt={demoCandidates[0].name}
                    className="h-7 w-7 rounded-full object-cover object-top"
                  />
                  <span className="text-xs font-bold text-[#FBF8E9]">
                    {demoCandidates[0].name}
                  </span>
                </div>
                <p className="mt-1.5 text-[11px] leading-snug text-[#D0D2D4]">
                  “{demoCandidates[0].sampleAnswer}”
                </p>
              </div>
              <div className="rounded-xl border border-white/15 bg-[#181A1E] p-3">
                <div className="flex items-center gap-2">
                  <img
                    src={demoCandidates[1].avatarSrc}
                    alt={demoCandidates[1].name}
                    className="h-7 w-7 rounded-full object-cover object-top"
                  />
                  <span className="text-xs font-bold text-[#FBF8E9]">
                    {demoCandidates[1].name}
                  </span>
                </div>
                <p className="mt-1.5 text-[11px] leading-snug text-[#D0D2D4]">
                  “{demoCandidates[1].sampleAnswer}”
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              {!shortlisted ? (
                <button
                  type="button"
                  onClick={() => setShortlisted(true)}
                  className="inline-flex items-center gap-2 rounded-[40px] bg-[#F49426] px-5 py-2.5 text-xs font-bold text-[#1A1C1E] hover:bg-[#ff9f36]"
                >
                  <span>Shortlist Ananya</span>
                </button>
              ) : (
                <>
                  <span className="inline-flex items-center gap-1.5 rounded-[40px] bg-[#7DCA86] px-4 py-2 text-xs font-bold text-[#1A1C1E]">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Ananya shortlisted</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setShortlisted(false)}
                    className="inline-flex items-center gap-1.5 rounded-[40px] border border-white/25 px-4 py-2 text-xs font-bold text-[#FBF8E9] hover:bg-white/10"
                  >
                    <RotateCcw className="h-3 w-3" aria-hidden="true" />
                    <span>Undo</span>
                  </button>
                </>
              )}
              <button
                type="button"
                onClick={() => goToChapter(3)}
                className="text-xs font-semibold text-[#D0D2D4] underline underline-offset-4 hover:text-[#F49426]"
              >
                Revisit recording
              </button>
            </div>
            {!shortlisted && (
              <p className="text-[11px] text-[#8A8B8C]">
                Status: Awaiting human review — AI never shortlists automatically.
              </p>
            )}
          </div>
        )}
      </div>
    );
  };

  /* Reduced-motion / non-WebGL static fallback: 6 accessible, interactive chapters stacked cleanly */
  if (experience === "static") {
    return (
      <section
        aria-label="HireAI interactive interview journey"
        className="-mt-20 bg-[#0D0E12] px-4 pb-16 pt-28 text-[#FBF8E9] sm:px-6"
      >
        <div className="mx-auto max-w-[1280px] space-y-12">
          {journeyScenes.map((sc, idx) => (
            <div
              key={sc.id}
              id={`static-chapter-0${idx + 1}`}
              className="grid items-center gap-8 rounded-[32px] border border-white/10 bg-[#15171C] p-6 sm:p-10 lg:grid-cols-12"
            >
              <div className="lg:col-span-6">
                <div className="overflow-hidden rounded-[22px] border border-white/10 bg-[#1B1D22]">
                  {idx === 5 ? (
                    <div className="grid gap-3 p-4 sm:grid-cols-2">
                      {demoCandidates.slice(0, 2).map((c) => (
                        <div key={c.id} className="overflow-hidden rounded-xl bg-[#0D0E12] p-3">
                          <img
                            src={c.avatarSrc}
                            alt={c.name}
                            className="aspect-[16/10] w-full rounded-lg object-cover object-top"
                          />
                          <p className="mt-2 text-sm font-bold text-[#FBF8E9]">{c.name}</p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <img
                      src="/people/ananya-interview.jpg"
                      alt="Ananya Rao recorded interview preview"
                      className="aspect-[16/10] w-full object-cover object-top"
                    />
                  )}
                </div>
              </div>
              <div className="lg:col-span-6">{renderChapterBody(idx)}</div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section
      ref={trackRef}
      aria-label="Continuous 3D recruitment story"
      className="relative -mt-20 h-[600svh] bg-[#0D0E12] text-[#FBF8E9]"
    >
      {/* Scroll anchors for direct navbar/hash jumps */}
      {journeyScenes.map((sc, idx) => (
        <div
          key={sc.id}
          id={sc.id}
          aria-hidden="true"
          className="pointer-events-none absolute left-0 h-px w-px"
          style={{ top: `${(idx / (TOTAL_CHAPTERS - 1)) * 83.3}%` }}
        />
      ))}

      {/* Sticky 100svh stage */}
      <div className="sticky top-0 flex h-[100svh] w-full flex-col overflow-hidden bg-[#0D0E12]">
        {/* Desktop background 3D gallery fills viewport; mobile takes top 44svh cleanly */}
        <div className="relative h-[43svh] w-full shrink-0 md:absolute md:inset-0 md:h-full">
          <GalleryStage
            mode="continuous"
            progress={progressRef}
            sceneCount={TOTAL_CHAPTERS}
            interactive={false}
            storyRefs={{
              chapterRef,
              wipeRef,
              stateRef: storyStateRef,
            }}
            label={`Chapter ${currentScene.number}: ${currentScene.stage}`}
            className="h-full w-full"
            backdrop={<InitialComposedBackdrop visible={experience === "pending"} />}
            fallback={<InitialComposedBackdrop visible />}
          />
          {/* Subtle atmospheric right scrim on desktop so right-hand copy is always razor readable */}
          <div
            className="pointer-events-none hidden md:block md:absolute md:inset-y-0 md:right-0 md:w-[48%]"
            style={{
              background:
                "linear-gradient(90deg, rgba(13,14,18,0) 0%, rgba(13,14,18,0.82) 32%, rgba(13,14,18,0.96) 100%)",
            }}
            aria-hidden="true"
          />
        </div>

        {/* Accessible DOM narrative panel: right column on desktop, stacked below 3D scene on mobile */}
        <div className="relative z-10 flex flex-1 flex-col justify-between px-4 pb-3 pt-2 md:pointer-events-none md:justify-center md:px-8 md:pb-20 md:pt-24">
          <div className="mx-auto flex w-full max-w-[1400px] md:justify-end">
            <div className="pointer-events-auto w-full rounded-[26px] border border-white/10 bg-[#0D0E12]/90 p-4 backdrop-blur-md md:max-w-[445px] md:p-6">
              <AnimatePresence mode="wait">
                <m.div
                  key={chapter}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.14, ease: "easeOut" }}
                >
                  {renderChapterBody(chapter)}
                </m.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Compact Bottom HUD: 6-step progress, Previous, Next, Skip, Static toggle */}
        <div className="relative z-20 mx-auto mb-3 flex w-[calc(100%-24px)] max-w-[1380px] flex-wrap items-center justify-between gap-2 rounded-[40px] border border-white/12 bg-[#14161B]/90 px-3 py-2 text-xs backdrop-blur-md md:absolute md:bottom-4 md:left-1/2 md:mb-0 md:-translate-x-1/2 md:px-5">
          <div className="flex items-center gap-1.5" role="tablist" aria-label="Story chapters">
            {journeyScenes.map((sc, idx) => {
              const active = idx === chapter;
              return (
                <button
                  key={sc.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => goToChapter(idx)}
                  className={`rounded-full px-2.5 py-1 font-bold transition-colors ${
                    active
                      ? "bg-[#F49426] text-[#1A1C1E]"
                      : "text-[#D0D2D4] hover:bg-white/10 hover:text-[#FBF8E9]"
                  }`}
                >
                  {sc.number}
                </button>
              );
            })}
            <span className="ml-2 hidden font-semibold text-[#D0D2D4] lg:inline">
              {currentScene.stage}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => goToChapter(chapter - 1)}
              disabled={chapter === 0}
              aria-label="Previous chapter"
              className="inline-flex items-center gap-1 rounded-full border border-white/15 px-3 py-1 font-semibold text-[#FBF8E9] transition-colors hover:bg-white/10 disabled:opacity-35"
            >
              <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Prev</span>
            </button>
            <button
              type="button"
              onClick={() => (chapter < TOTAL_CHAPTERS - 1 ? goToChapter(chapter + 1) : skipToNextSection())}
              aria-label={chapter < TOTAL_CHAPTERS - 1 ? "Next chapter" : "Continue below gallery"}
              className="inline-flex items-center gap-1 rounded-full bg-white/12 px-3 py-1 font-semibold text-[#FBF8E9] transition-colors hover:bg-white/20"
            >
              <span>{chapter < TOTAL_CHAPTERS - 1 ? "Next" : "Handover"}</span>
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={skipToNextSection}
              className="inline-flex items-center gap-1 rounded-full border border-white/15 px-3 py-1 font-semibold text-[#D0D2D4] transition-colors hover:border-[#F49426] hover:text-[#F49426]"
            >
              <FastForward className="h-3 w-3" aria-hidden="true" />
              <span>Skip</span>
            </button>
            <button
              type="button"
              onClick={() => setSkip3D(true)}
              className="hidden rounded-full px-2.5 py-1 text-[11px] font-medium text-[#8A8B8C] hover:text-[#FBF8E9] sm:inline-block"
            >
              Static view
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
