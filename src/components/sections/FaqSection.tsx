import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import { Faq } from "@/components/ui/faq";
import { siteConfig } from "@/config/site";
import { faqContent, type FAQItem } from "@/data/landing";
import { MaskLines, Reveal } from "@/components/ui/motion";

/** Brand skin for the shared shadcn-style FAQ: white rounded card, Rooman type and colours. */
const brandSkin = [
  "[&_[data-slot=faq-list]]:rounded-[30px]",
  "[&_[data-slot=faq-list]]:border",
  "[&_[data-slot=faq-list]]:border-[#E4E4E4]",
  "[&_[data-slot=faq-list]]:bg-white",
  "[&_[data-slot=faq-list]]:px-6",
  "sm:[&_[data-slot=faq-list]]:px-8",
  "[&_[data-slot=faq-list]]:py-2",
  "[&_[data-slot=faq-list]]:shadow-[0_2px_12px_rgba(26,28,30,0.04)]",
  "[&_[data-slot=faq-question]]:font-bold",
  "[&_[data-slot=faq-question]]:text-[#1A1C1E]",
  "sm:[&_[data-slot=faq-question]]:text-lg",
  "[&_[data-slot=faq-answer]]:text-[#444748]",
  "[&_[data-slot=faq-container]]:max-w-[1200px]",
].join(" ");

interface FaqSectionProps {
  items?: FAQItem[];
  /** Show the eyebrow, heading and contact line beside the questions. */
  showHeader?: boolean;
  id?: string;
  eyebrow?: string;
  titlePrefix?: string;
  titleHighlight?: string;
  description?: string;
}

export function FaqSection({
  items = faqContent.items,
  showHeader = true,
  id = "faq",
  eyebrow = faqContent.eyebrow,
  titlePrefix = faqContent.line1,
  titleHighlight = faqContent.highlight,
  description = "Straight answers about interviews, evaluation, proctoring, pricing and data protection.",
}: FaqSectionProps) {
  if (!showHeader) {
    return (
      <Faq
        id={id}
        aria-label="Frequently asked questions"
        layout="stacked"
        eyebrow={null}
        title={null}
        description={null}
        footer={null}
        items={items}
        defaultValue={items[0]?.id}
        className={`py-10 sm:py-14 ${brandSkin} [&_[data-slot=faq-list]]:max-w-[920px]`}
      />
    );
  }

  return (
    <Faq
      id={id}
      aria-label="Frequently asked questions"
      layout="split"
      items={items}
      defaultValue={items[0]?.id}
      className={`py-20 sm:py-24 ${brandSkin} lg:[&_[data-slot=faq-header]]:sticky lg:[&_[data-slot=faq-header]]:top-28 lg:[&_[data-slot=faq-header]]:self-start`}
      eyebrow={<span className="eyebrow">{eyebrow}</span>}
      title={
        <span className="font-display block text-4xl text-[#1A1C1E] sm:text-5xl">
          <MaskLines
            lines={[
              <span key="line">
                {titlePrefix} <span className="text-[#F49426]">{titleHighlight}</span>
              </span>,
            ]}
          />
        </span>
      }
      description={
        <Reveal as="span" delay={0.15} className="block text-base text-[#444748] sm:text-lg">
          {description}
        </Reveal>
      }
      footer={
        <Reveal as="span" delay={0.3} className="flex flex-col gap-3">
          <span className="text-[#444748]">Still have questions?</span>
          <span className="flex flex-wrap gap-2.5">
            <Link
              href="/contact"
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full bg-[#F49426] px-5 text-sm font-bold text-[#1A1C1E] transition-colors hover:bg-[#E08218]"
            >
              Contact us
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={`mailto:${siteConfig.brand.contactEmail}`}
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-[#1A1C1E]/20 px-5 text-sm font-semibold text-[#1A1C1E] transition-colors hover:border-[#F49426]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              {siteConfig.brand.contactEmail}
            </a>
          </span>
          <Link href="/faq" className="text-sm font-semibold text-[#272B69] underline underline-offset-4 hover:no-underline">
            See all FAQs
          </Link>
        </Reveal>
      }
    />
  );
}
