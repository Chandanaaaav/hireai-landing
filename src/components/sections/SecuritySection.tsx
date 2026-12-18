"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Cloud, Lock, Shield, Users } from "lucide-react";
import { securityContent } from "@/data/landing";
import { MaskLines, Reveal, Stagger, StaggerItem } from "@/components/ui/motion";

const ICON_MAP = {
  "check-circle": CheckCircle2,
  shield: Shield,
  lock: Lock,
  users: Users,
  cloud: Cloud,
} as const;

export function SecuritySection() {
  const [roleView, setRoleView] = useState<"recruiter" | "interviewer">("recruiter");

  return (
    <section id="security" className="dark-panel px-3 py-12 sm:px-6 sm:py-16">
      <div className="mx-auto max-w-[1260px] overflow-hidden rounded-[36px] bg-[#1A1C1E] px-6 py-14 text-[#FBF8E9] shadow-[0_30px_70px_-25px_rgba(0,0,0,0.65)] sm:px-12 sm:py-18">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Left Verified Security Statement */}
          <div className="lg:col-span-6">
            <Reveal y={16} blur={false}>
              <p className="eyebrow">SECURITY AND PRIVACY</p>
            </Reveal>
            <h2 className="font-display mt-3 text-[clamp(32px,4.2vw,50px)] leading-[1.02]">
              <MaskLines
                lines={[
                  "YOUR CANDIDATE DATA.",
                  <span key="hl" className="text-[#F49426]">PROTECTED.</span>,
                ]}
              />
            </h2>
            <Reveal delay={0.2}>
              <p className="mt-4 max-w-xl text-base text-[#D0D2D4] sm:text-lg">
                {securityContent.description}
              </p>
            </Reveal>

            {/* Five Verified Security Capabilities */}
            <Stagger className="mt-7 grid gap-3 sm:grid-cols-2" delay={0.2}>
              {securityContent.cards.map((card) => {
                const Icon = ICON_MAP[card.icon];
                return (
                  <StaggerItem
                    key={card.id}
                    variant="tilt"
                    className="rounded-2xl border border-white/10 bg-white/[0.04] p-4"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#F49426]/15 text-[#F49426]">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <h3 className="text-sm font-extrabold text-[#FBF8E9]">{card.title}</h3>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[#D0D2D4]">{card.plain}</p>
                  </StaggerItem>
                );
              })}
            </Stagger>

            <Reveal delay={0.3} className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/security"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#F49426] px-6 text-xs font-bold uppercase tracking-wider text-[#1A1C1E] hover:bg-[#E08218]"
              >
                <span>Explore Security</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/privacy"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/25 px-5 text-xs font-bold text-[#FBF8E9] hover:border-[#F49426]"
              >
                <span>Privacy Policy →</span>
              </Link>
            </Reveal>
          </div>

          {/* Right Animated RBAC & Encryption Inspection Card */}
          <Reveal tilt={14} y={60} scale={0.94} delay={0.2} className="lg:col-span-6">
            <div className="rounded-[28px] border border-white/15 bg-[#23262A] p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
                <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#F49426]">
                  ACCESS-CONTROLLED INTERVIEW RECORD
                </span>
                <div className="flex rounded-full bg-black/40 p-1 text-[11px]">
                  <button
                    type="button"
                    onClick={() => setRoleView("recruiter")}
                    className={`rounded-full px-3 py-1 font-bold transition-colors ${
                      roleView === "recruiter"
                        ? "bg-[#F49426] text-[#1A1C1E]"
                        : "text-[#D0D2D4]"
                    }`}
                  >
                    Recruiter role
                  </button>
                  <button
                    type="button"
                    onClick={() => setRoleView("interviewer")}
                    className={`rounded-full px-3 py-1 font-bold transition-colors ${
                      roleView === "interviewer"
                        ? "bg-[#F49426] text-[#1A1C1E]"
                        : "text-[#D0D2D4]"
                    }`}
                  >
                    Panel reviewer
                  </button>
                </div>
              </div>

              <div className="mt-4 space-y-3">
                <div className="flex items-center gap-3 rounded-2xl bg-black/30 p-3">
                  <img
                    src="/people/ananya-interview.jpg"
                    alt="Ananya Rao protected record"
                    className="h-11 w-11 rounded-full object-cover object-top"
                  />
                  <div className="flex-1">
                    <p className="text-sm font-extrabold">Ananya Rao · Data Analyst</p>
                    <p className="text-[11px] text-[#A3A5A8]">Isolated organisation workspace · AWS infrastructure</p>
                  </div>
                  <Lock className="h-4 w-4 text-[#7DCA86]" />
                </div>

                <div className="grid gap-2.5 sm:grid-cols-2">
                  <div className="rounded-xl border border-white/10 bg-black/20 p-3">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#A3A5A8]">
                      RECORDING &amp; TRANSCRIPT
                    </p>
                    <p className="mt-1 text-xs font-bold text-[#7DCA86]">
                      {roleView === "recruiter"
                        ? "Full playback + shortlist permissions"
                        : "Assigned role playback only"}
                    </p>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-black/20 p-3">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#A3A5A8]">
                      ENCRYPTION STATE
                    </p>
                    <p className="mt-1 text-xs font-bold text-[#FBF8E9]">
                      TLS in transit · AES-256 at rest
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
