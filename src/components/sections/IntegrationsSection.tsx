"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Calendar, CheckCircle2, Clock, Link2, Mail, Video } from "lucide-react";
import { comingSoonIntegrations, integrationsList } from "@/data/integrations";
import { IntegrationBrandLogo } from "@/components/cinema/BrandLogos";
import { MaskLines, Reveal, Stagger, StaggerItem } from "@/components/ui/motion";

export function IntegrationsSection({ showHeader = true }: { showHeader?: boolean }) {
  const [selectedId, setSelectedId] = useState(integrationsList[0].id);
  const [workflowStep, setWorkflowStep] = useState(0);

  const selected =
    [...integrationsList, ...comingSoonIntegrations].find((i) => i.id === selectedId) ??
    integrationsList[0];

  // Animate practical invite -> calendar event -> Google Meet link flow automatically
  useEffect(() => {
    const id = window.setInterval(() => {
      setWorkflowStep((s) => (s + 1) % 3);
    }, 2400);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section id="integrations" className="bg-[#FAFAFA] py-20 sm:py-24">
      <div className="mx-auto max-w-[1260px] px-4 sm:px-8">
        {showHeader && (
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <Reveal y={16} blur={false}>
                <p className="eyebrow">ECOSYSTEM & WORKFLOW</p>
              </Reveal>
              <h2 className="font-display mt-3 text-[clamp(32px,4.4vw,52px)] leading-[1.02] text-[#1A1C1E]">
                <MaskLines
                  lines={[
                    <span key="line">
                      CONNECT YOUR <span className="text-[#F49426]">RECRUITMENT TOOLS.</span>
                    </span>,
                  ]}
                />
              </h2>
              <Reveal delay={0.2}>
                <p className="mt-3 text-base text-[#444748] sm:text-lg">
                  Bring HireAI into the calendar, messaging, and ATS tools your recruitment team already uses.
                </p>
              </Reveal>
            </div>
            <Reveal delay={0.3} className="flex flex-wrap gap-2.5">
              <Link
                href="/integrations"
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full bg-[#F49426] px-5 text-xs font-bold uppercase tracking-wider text-[#1A1C1E] hover:bg-[#E08218]"
              >
                <span>Explore Integrations</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                href="/developers"
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-[#1A1C1E] px-5 text-xs font-bold text-[#1A1C1E] hover:bg-[#1A1C1E] hover:text-[#FBF8E9]"
              >
                <span>API Documentation →</span>
              </Link>
            </Reveal>
          </div>
        )}

        <Stagger className="mt-10 grid items-stretch gap-8 lg:grid-cols-12" stagger={0.15}>
          {/* Practical Animated Scheduling Demonstration (Replaces old orbiting initials!) */}
          <StaggerItem variant="tilt" className="flex flex-col justify-between rounded-[32px] bg-[#1A1C1E] p-6 text-[#FBF8E9] shadow-[0_24px_50px_-20px_rgba(26,28,30,0.4)] sm:p-8 lg:col-span-6">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="eyebrow">LIVE SCHEDULING HAND-OFF DEMO</span>
                <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[10px] font-bold text-[#D0D2D4]">
                  Sample Data
                </span>
              </div>
              <p className="mt-2 text-lg font-extrabold">
                Shortlist click → Calendar invite &amp; Meet link
              </p>

              {/* Animated 3-Step Flow */}
              <div className="mt-6 space-y-3">
                {/* Step 1: Invite Triggered */}
                <motion.div
                  animate={{
                    borderColor: workflowStep === 0 ? "#F49426" : "rgba(255,255,255,0.12)",
                    backgroundColor: workflowStep === 0 ? "rgba(244,148,38,0.12)" : "rgba(255,255,255,0.04)",
                  }}
                  className="flex items-center gap-3 rounded-2xl border p-3.5"
                >
                  <img
                    src="/people/ananya-interview.jpg"
                    alt="Ananya Rao"
                    className="h-10 w-10 rounded-full object-cover object-top"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-extrabold">01. Candidate Invited for Final Round</p>
                    <p className="text-[11px] text-[#D0D2D4]">Ananya Rao · Data Analyst · Next-stage slot selected</p>
                  </div>
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#7DCA86]" />
                </motion.div>

                {/* Step 2: Calendar Sync */}
                <motion.div
                  animate={{
                    borderColor: workflowStep === 1 ? "#F49426" : "rgba(255,255,255,0.12)",
                    backgroundColor: workflowStep === 1 ? "rgba(244,148,38,0.12)" : "rgba(255,255,255,0.04)",
                  }}
                  className="flex items-center gap-3 rounded-2xl border p-3.5"
                >
                  <IntegrationBrandLogo id="google-calendar" className="h-10 w-10 shrink-0" />
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-extrabold">02. Google Calendar Event Created</p>
                    <p className="flex items-center gap-1.5 text-[11px] text-[#D0D2D4]">
                      <Calendar className="h-3 w-3 text-[#F49426]" /> Thu · 11:00 AM IST · Panel + Candidate synced
                    </p>
                  </div>
                  <Clock className="h-4 w-4 shrink-0 text-[#F49426]" />
                </motion.div>

                {/* Step 3: Google Meet Link & Notification */}
                <motion.div
                  animate={{
                    borderColor: workflowStep === 2 ? "#7DCA86" : "rgba(255,255,255,0.12)",
                    backgroundColor: workflowStep === 2 ? "rgba(125,202,134,0.14)" : "rgba(255,255,255,0.04)",
                  }}
                  className="flex items-center gap-3 rounded-2xl border p-3.5"
                >
                  <IntegrationBrandLogo id="google-meet" className="h-10 w-10 shrink-0" />
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-extrabold">03. Google Meet Link &amp; Confirmation Dispatched</p>
                    <p className="flex items-center gap-2 text-[11px] text-[#D0D2D4]">
                      <span className="inline-flex items-center gap-1">
                        <Video className="h-3 w-3 text-[#7DCA86]" /> meet.google.com/hire-ai-demo
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Mail className="h-3 w-3 text-[#F49426]" /> Sent via Gmail SMTP
                      </span>
                    </p>
                  </div>
                  <Link2 className="h-4 w-4 shrink-0 text-[#7DCA86]" />
                </motion.div>
              </div>
            </div>

            {/* Verified Logos Strip */}
            <div className="mt-6 border-t border-white/10 pt-5">
              <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#A3A5A8]">
                SELECT AN INTEGRATION TO INSPECT DETAILS
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {integrationsList.map((item) => {
                  const active = selected.id === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedId(item.id)}
                      className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-bold transition-all ${
                        active
                          ? "bg-[#F49426] text-[#1A1C1E]"
                          : "bg-white/10 text-[#FBF8E9] hover:bg-white/20"
                      }`}
                    >
                      <IntegrationBrandLogo id={item.id} className="h-5 w-5 rounded-md" />
                      <span>{item.name}</span>
                    </button>
                  );
                })}
                {comingSoonIntegrations.map((item) => {
                  const active = selected.id === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedId(item.id)}
                      className={`inline-flex items-center gap-2 rounded-full border border-white/20 px-3 py-1.5 text-xs font-bold transition-all ${
                        active ? "bg-white text-[#1A1C1E]" : "bg-transparent text-[#D0D2D4] hover:bg-white/10"
                      }`}
                    >
                      <IntegrationBrandLogo id={item.id} className="h-5 w-5 rounded-md" />
                      <span>{item.name}</span>
                      <span className="rounded bg-white/15 px-1.5 py-0.5 text-[9px] uppercase">Soon</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </StaggerItem>

          {/* Right Integration Inspector Card */}
          <StaggerItem variant="tilt" className="flex flex-col justify-between rounded-[32px] border border-[#E4E4E4] bg-white p-6 shadow-[0_12px_36px_-18px_rgba(26,28,30,0.12)] sm:p-8 lg:col-span-6">
            <div>
              <div className="flex items-center gap-3.5">
                <IntegrationBrandLogo id={selected.id} className="h-12 w-12 rounded-2xl shadow-sm ring-1 ring-black/5" />
                <div>
                  <h3 className="text-2xl font-extrabold text-[#1A1C1E]">{selected.name}</h3>
                  <span
                    className={`inline-block rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                      selected.status === "available"
                        ? "bg-[#7DCA86]/30 text-[#1A1C1E]"
                        : "bg-[#EFEFEF] text-[#444748]"
                    }`}
                  >
                    {selected.availability} · {selected.category}
                  </span>
                </div>
              </div>

              <div className="mt-6 space-y-4">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#F49426]">
                    WHAT IT DOES
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-[#1A1C1E] sm:text-base">{selected.what}</p>
                </div>

                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#272B69]">
                    HOW IT HELPS RECRUITMENT
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-[#444748]">{selected.recruitment}</p>
                </div>

                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#444748]">
                    INFORMATION EXCHANGED
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {selected.dataExchanged.map((field) => (
                      <span
                        key={field}
                        className="rounded-full bg-[#F4F6FA] px-3 py-1 text-xs font-semibold text-[#1A1C1E]"
                      >
                        {field}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl bg-[#FBF8E9] p-4 ring-1 ring-[#F49426]/30">
                  <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#272B69]">
                    SETUP REQUIREMENT
                  </p>
                  <p className="mt-1 text-sm text-[#1A1C1E]">{selected.setup}</p>
                </div>
              </div>
            </div>
          </StaggerItem>
        </Stagger>
      </div>
    </section>
  );
}
