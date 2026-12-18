import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, UserRound, Users } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { ActionLink } from "@/components/ui/ActionLink";
import { FeatureIconCircle } from "@/components/ui/FeatureIconCircle";
import { Reveal } from "@/components/ui/MotionProvider";
import { FocusGallery } from "@/components/three/FocusGallery";
import { FeaturePreview } from "@/components/product/FeaturePreview";
import { siteConfig } from "@/config/site";
import { allFeatures, getFeature } from "@/data/features";

export function generateStaticParams() {
  return allFeatures.map((f) => ({ slug: f.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const f = getFeature(slug);
  if (!f) return {};
  return { title: f.title, description: f.description };
}

const CHAPTER_BY_FEATURE: Record<string, { href: string; label: string }> = {
  "automated-job-builder": { href: "/#chapter-02", label: "Return to Ch 02 · Create the role" },
  "ai-question-generation": { href: "/#chapter-02", label: "Return to Ch 02 · Create the role" },
  "resume-profile-parsing": { href: "/#chapter-02", label: "Return to Ch 02 · Create the role" },
  "role-based-pipeline-tracker": { href: "/#chapter-03", label: "Return to Ch 03 · Invite candidates" },
  "bulk-recruitment": { href: "/#chapter-03", label: "Return to Ch 03 · Invite candidates" },
  "ai-video-interviews": { href: "/#chapter-04", label: "Return to Ch 04 · Hear the answer" },
  "proctoring-trust-score": { href: "/#chapter-04", label: "Return to Ch 04 · Hear the answer" },
  "interview-transcription": { href: "/#chapter-04", label: "Return to Ch 04 · Hear the answer" },
  "ai-candidate-evaluation": { href: "/#chapter-05", label: "Return to Ch 05 · Review the evidence" },
  "technical-skill-assessments": { href: "/#chapter-05", label: "Return to Ch 05 · Review the evidence" },
  "side-by-side-comparison": { href: "/#chapter-06", label: "Return to Ch 06 · Make the shortlist" },
  "smart-shortlisting": { href: "/#chapter-06", label: "Return to Ch 06 · Make the shortlist" },
};

export default async function FeatureDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const f = getFeature(slug);
  if (!f) notFound();
  const related = f.related.map(getFeature).filter((x): x is NonNullable<typeof x> => Boolean(x));
  const storyLink = CHAPTER_BY_FEATURE[f.id] ?? { href: "/#chapter-01", label: "Return to sample interview" };

  return (
    <>
      <PageHeader
        eyebrow={`${f.number} · ${f.title}`}
        titlePrefix={f.benefitHeading[0]}
        titleHighlight={f.benefitHeading[1]}
        description={f.description}
        breadcrumbs={[{ label: "Features", href: "/features" }, { label: f.title }]}
        actions={
          <>
            <ActionLink href={siteConfig.routes.startFree} variant="primary">
              <span>Start for Free</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ActionLink>
            <ActionLink href={siteConfig.routes.bookDemo} variant="secondary">
              Request a Demo
            </ActionLink>
            <Link
              href={storyLink.href}
              className="inline-flex items-center gap-1.5 rounded-[40px] border border-[#E4E4E4] bg-white px-5 py-3 text-sm font-bold text-[#1A1C1E] transition-colors hover:border-[#F49426] hover:text-[#272B69]"
            >
              <span>{storyLink.label}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </>
        }
        visual={
          <FocusGallery
            panelKey={`${f.panel}:ananya`}
            fallbackPreview={f.preview}
            label={`3D demonstration: the ${f.title} screen brought forward from a curved gallery of recruitment screens.`}
            caption="3D demonstration · demo data"
          />
        }
      />

      {/* Product interface preview + how it works */}
      <section aria-labelledby="how-feature-heading" className="px-4 py-20 sm:px-6">
        <div className="mx-auto grid max-w-[1200px] items-start gap-12 lg:grid-cols-2">
          <Reveal className="lg:sticky lg:top-28">
            <p className="eyebrow">Product preview</p>
            <div className="mt-4 rounded-[40px] bg-[#1A1C1E] p-5 sm:p-8">
              <div className="mx-auto max-w-md">
                <FeaturePreview kind={f.preview} />
              </div>
            </div>
          </Reveal>
          <div>
            <p className="eyebrow">How it works</p>
            <h2 id="how-feature-heading" className="font-display mt-3 text-3xl text-[#1A1C1E] sm:text-5xl">
              THREE <span className="text-[#F49426]">SIMPLE STEPS.</span>
            </h2>
            <ol className="mt-8 space-y-4">
              {f.howItWorks.map((step, i) => (
                <Reveal as="li" key={step.title} delay={i * 0.08} className="flex gap-4 rounded-[30px] border border-[#E4E4E4] bg-white p-6">
                    <span className="font-display flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F49426] text-lg text-[#1A1C1E]">{i + 1}</span>
                    <span>
                      <span className="block text-lg font-bold text-[#1A1C1E]">{step.title}</span>
                      <span className="mt-1 block text-sm leading-relaxed text-[#444748] sm:text-base">{step.detail}</span>
                    </span>
                </Reveal>
              ))}
            </ol>

            <div className={`mt-10 grid gap-4 ${f.candidateBenefits ? "sm:grid-cols-2" : ""}`}>
              <div className="rounded-[30px] bg-[#FBF8E9] p-6">
                <h3 className="flex items-center gap-2 text-base font-bold text-[#1A1C1E]">
                  <Users className="h-5 w-5 text-[#F49426]" aria-hidden="true" /> For recruiters
                </h3>
                <ul className="mt-3 space-y-2">
                  {f.recruiterBenefits.map((b) => (
                    <li key={b} className="flex gap-2 text-sm text-[#444748]">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#2E7E40]" aria-hidden="true" /> {b}
                    </li>
                  ))}
                </ul>
              </div>
              {f.candidateBenefits && (
                <div className="rounded-[30px] bg-[#F4F6FA] p-6">
                  <h3 className="flex items-center gap-2 text-base font-bold text-[#1A1C1E]">
                    <UserRound className="h-5 w-5 text-[#272B69]" aria-hidden="true" /> For candidates
                  </h3>
                  <ul className="mt-3 space-y-2">
                    {f.candidateBenefits.map((b) => (
                      <li key={b} className="flex gap-2 text-sm text-[#444748]">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#2E7E40]" aria-hidden="true" /> {b}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Related */}
      <section aria-labelledby="related-heading" className="px-4 pb-10 sm:px-6">
        <div className="mx-auto max-w-[1200px]">
          <h2 id="related-heading" className="font-display text-2xl text-[#1A1C1E] sm:text-3xl">
            RELATED <span className="text-[#F49426]">FEATURES.</span>
          </h2>
          <ul className="mt-6 grid gap-4 md:grid-cols-3">
            {related.map((r) => (
              <li key={r.id}>
                <Link href={`/features/${r.id}`} className="group flex h-full items-start gap-4 rounded-[30px] border border-[#E4E4E4] bg-white p-6 transition-all hover:-translate-y-1 hover:border-[#F49426]/60">
                  <FeatureIconCircle icon={r.icon} accent={r.accent} />
                  <span>
                    <span className="block font-bold text-[#1A1C1E]">{r.title}</span>
                    <span className="mt-1 block text-sm text-[#444748]">{r.description}</span>
                    <span className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-[#272B69] group-hover:text-[#F49426]">
                      Explore <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
