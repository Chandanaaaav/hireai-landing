import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AlertCircle, ArrowRight, CheckCircle2 } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { FaqSection } from "@/components/sections/FaqSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { SolutionDemo } from "@/components/sections/SolutionDemo";
import { ActionLink } from "@/components/ui/ActionLink";
import { FeatureIconCircle, IconCircle } from "@/components/ui/FeatureIconCircle";
import { Reveal } from "@/components/ui/MotionProvider";
import { getFeature } from "@/data/features";
import { DEMO_LABEL } from "@/data/journey";
import { getSolution, solutions } from "@/data/solutions";

export function generateStaticParams() {
  return solutions.map((s) => ({ slug: s.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = getSolution(slug);
  if (!s) return {};
  return { title: s.title, description: s.description };
}

export default async function SolutionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = getSolution(slug);
  if (!s) notFound();
  const features = s.features.map(getFeature).filter((x): x is NonNullable<typeof x> => Boolean(x));

  return (
    <>
      <PageHeader
        eyebrow={`SOLUTIONS · ${s.title.toUpperCase()}`}
        titlePrefix={s.heading[0]}
        titleHighlight={s.heading[1]}
        description={s.description}
        breadcrumbs={[{ label: "Solutions", href: "/solutions" }, { label: s.title }]}
        actions={
          <>
            <ActionLink href={s.cta.href} variant="primary">
              <span>{s.cta.label}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ActionLink>
            <ActionLink href="/how-it-works" variant="secondary">
              See how it works
            </ActionLink>
          </>
        }
        visual={<SolutionDemo demo={s.demo} />}
      />

      {/* Challenges → how HireAI helps */}
      <section aria-labelledby="challenges-heading" className="px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-[1200px]">
          <h2 id="challenges-heading" className="font-display text-3xl text-[#1A1C1E] sm:text-5xl">
            THE CHALLENGE, <span className="text-[#F49426]">AND HOW WE HELP.</span>
          </h2>
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <div className="rounded-[30px] bg-[#EFEFEF] p-6 sm:p-8">
              <p className="eyebrow">Business challenges</p>
              <ul className="mt-5 space-y-5">
                {s.challenges.map((c) => (
                  <li key={c.title} className="flex gap-3">
                    <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#CF3E2A]" aria-hidden="true" />
                    <span>
                      <span className="block font-bold text-[#1A1C1E]">{c.title}</span>
                      <span className="text-sm text-[#444748]">{c.detail}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-[30px] bg-[#FBF8E9] p-6 sm:p-8">
              <p className="eyebrow">How HireAI helps</p>
              <ul className="mt-5 space-y-5">
                {s.helps.map((h) => (
                  <li key={h.title} className="flex gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#2E7E40]" aria-hidden="true" />
                    <span>
                      <span className="block font-bold text-[#1A1C1E]">{h.title}</span>
                      <span className="text-sm text-[#444748]">{h.detail}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Example */}
      <section aria-labelledby="example-heading" className="px-3 sm:px-6">
        <div className="dark-panel mx-auto max-w-[1240px] rounded-[40px] bg-[#1A1C1E] px-5 py-14 text-[#FBF8E9] sm:px-12">
          <p className="eyebrow">A realistic example</p>
          <h2 id="example-heading" className="mt-3 text-2xl font-bold sm:text-3xl">
            {s.example.title}
          </h2>
          <p className="mt-1 text-xs text-[#8A8B8C]">{DEMO_LABEL}</p>
          <ol className="mt-8 grid gap-4 md:grid-cols-4">
            {s.example.steps.map((step, i) => (
              <Reveal as="li" key={step} delay={i * 0.08} className="relative rounded-[30px] bg-[#25282B] p-6">
                <span className="font-display text-3xl text-[#F49426]">0{i + 1}</span>
                <p className="mt-3 text-sm leading-relaxed text-[#D0D2D4]">{step}</p>
                {i < s.example.steps.length - 1 && (
                  <ArrowRight className="absolute -right-4 top-1/2 hidden h-5 w-5 -translate-y-1/2 text-[#F49426] md:block" aria-hidden="true" />
                )}
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Related features */}
      <section aria-labelledby="sol-features-heading" className="px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-[1200px]">
          <div className="flex items-center gap-4">
            <IconCircle icon={s.icon} accent={s.accent} />
            <h2 id="sol-features-heading" className="font-display text-3xl text-[#1A1C1E] sm:text-4xl">
              FEATURES FOR <span className="text-[#F49426]">{s.title.toUpperCase()}.</span>
            </h2>
          </div>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((f) => (
              <li key={f.id}>
                <Link href={`/features/${f.id}`} className="group flex h-full flex-col gap-4 rounded-[30px] border border-[#E4E4E4] bg-white p-6 transition-all hover:-translate-y-1 hover:border-[#F49426]/60">
                  <FeatureIconCircle icon={f.icon} accent={f.accent} />
                  <span className="font-bold text-[#1A1C1E]">{f.title}</span>
                  <span className="text-sm text-[#444748]">{f.description}</span>
                  <span className="mt-auto inline-flex items-center gap-1 text-sm font-bold text-[#272B69] group-hover:text-[#F49426]">
                    Explore <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FaqSection items={s.faqs.map((f, i) => ({ id: `${s.id}-${i}`, question: f.q, answer: f.a }))} />
      <FinalCtaSection />
    </>
  );
}
