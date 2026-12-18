import { AlertCircle, CalendarDays } from "lucide-react";
import { siteConfig } from "@/config/site";
import type { PolicySection } from "@/data/legal";

interface LegalDocumentProps {
  lastUpdated: string;
  intro: string[];
  sections: PolicySection[];
  showApprovalNotice?: boolean;
}

/** Calm, readable legal layout: section navigation, update date, no decorative motion. */
export function LegalDocument({ lastUpdated, intro, sections, showApprovalNotice = true }: LegalDocumentProps) {
  const pendingApproval = lastUpdated.startsWith("[");
  return (
    <section className="px-4 py-12 sm:px-6 sm:py-16">
      <div className="mx-auto grid max-w-[1160px] gap-8 lg:grid-cols-[260px_1fr]">
        <nav aria-label="Sections in this document" className="lg:sticky lg:top-28 lg:max-h-[calc(100vh-8rem)] lg:self-start lg:overflow-y-auto">
          <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.12em] text-[#8A8B8C]">On this page</p>
          <ol className="space-y-1 text-sm">
            {sections.map((s) => (
              <li key={s.number}>
                <a href={`#section-${s.number}`} className="flex gap-2 rounded-xl px-3 py-1.5 text-[#444748] hover:bg-white hover:text-[#1A1C1E]">
                  <span className="font-semibold text-[#F49426]">{s.number}.</span>
                  <span>{s.title}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="min-w-0">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm text-[#444748] ring-1 ring-[#E4E4E4]">
            <CalendarDays className="h-4 w-4 text-[#F49426]" aria-hidden="true" />
            <span>
              <strong className="text-[#1A1C1E]">Last updated:</strong> {lastUpdated}
            </span>
          </p>

          {showApprovalNotice && pendingApproval && (
            <div role="note" className="mb-6 flex items-start gap-3 rounded-2xl border border-[#F49426]/40 bg-[#FFFCF5] p-4 text-xs text-[#1A1C1E] sm:text-sm">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#F49426]" aria-hidden="true" />
              <p>
                This document is awaiting legal sign-off. Confirm the publication date and registered company name ({siteConfig.brand.legalEntityName}) before release.
              </p>
            </div>
          )}

          <div className="space-y-8 rounded-[30px] border border-[#E4E4E4] bg-white p-6 sm:p-10">
            <div className="space-y-4 border-b border-[#E4E4E4] pb-6 text-base leading-relaxed text-[#444748]">
              {intro.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>
            <div className="space-y-10">
              {sections.map((section) => (
                <article key={section.number} id={`section-${section.number}`}>
                  <h2 className="text-lg font-bold text-[#1A1C1E] sm:text-xl">
                    {section.number}. {section.title}
                  </h2>
                  <div className="mt-3 max-w-[70ch] space-y-3 text-base leading-[1.7] text-[#444748]">
                    {section.paragraphs.map((p, idx) => (
                      <p key={idx}>{p}</p>
                    ))}
                    {section.bullets && (
                      <ul className="list-disc space-y-1.5 pl-6">
                        {section.bullets.map((bullet) => (
                          <li key={bullet}>{bullet}</li>
                        ))}
                      </ul>
                    )}
                    {section.closing && <p>{section.closing}</p>}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
