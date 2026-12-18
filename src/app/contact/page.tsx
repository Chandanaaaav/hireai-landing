import type { Metadata } from "next";
import Link from "next/link";
import { Building2, Headphones, LifeBuoy, Mail, MapPin, Phone, PlayCircle, Plug, ShieldCheck, UserRound } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { ContactForm } from "@/components/forms/ContactForm";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Request a HireAI demo, talk to sales, or get candidate, technical and integration support.",
};

const routes = [
  { intent: "demo", title: "Request a Demo", detail: "See HireAI with your own roles.", icon: PlayCircle, bg: "#F49426" },
  { intent: "sales", title: "Sales Enquiries", detail: "Plans, volumes and quotes.", icon: Building2, bg: "#F9D460" },
  { intent: "candidate", title: "Candidate Support", detail: "Help with an interview link.", icon: UserRound, bg: "#7DCA86" },
  { intent: "support", title: "Technical Support", detail: "Problems with your workspace.", icon: LifeBuoy, bg: "#EB9288" },
  { intent: "integration", title: "Integration Enquiries", detail: "APIs, webhooks and ATS sync.", icon: Plug, bg: "#F4F6FA" },
];

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ intent?: string }> }) {
  const params = await searchParams;
  const intent = params.intent ?? "demo";

  return (
    <>
      <PageHeader
        eyebrow="CONTACT US"
        titlePrefix="LET'S TALK"
        titleHighlight="HIRING."
        description="Tell us what you need and the right Rooman team will get back to you."
        breadcrumbs={[{ label: "Resources", href: "/resources" }, { label: "Contact Us" }]}
      />

      <section aria-labelledby="enquiry-heading" className="px-4 pt-14 sm:px-6">
        <div className="mx-auto max-w-[1200px]">
          <h2 id="enquiry-heading" className="text-lg font-bold text-[#1A1C1E]">
            What can we help with?
          </h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {routes.map((r) => {
              const active = r.intent === intent;
              return (
                <li key={r.intent}>
                  <Link
                    href={`/contact?intent=${r.intent}#contact-form`}
                    scroll={false}
                    aria-current={active ? "true" : undefined}
                    className={`flex h-full flex-col gap-3 rounded-[30px] border p-5 transition-all hover:-translate-y-1 ${
                      active ? "border-[#F49426] bg-[#FFFCF5] shadow-[0_12px_24px_-14px_rgba(244,148,38,0.6)]" : "border-[#E4E4E4] bg-white hover:border-[#F49426]/50"
                    }`}
                  >
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-full" style={{ backgroundColor: r.bg }} aria-hidden="true">
                      <r.icon className="h-5 w-5 text-[#1A1C1E]" />
                    </span>
                    <span className="font-bold text-[#1A1C1E]">{r.title}</span>
                    <span className="text-sm text-[#444748]">{r.detail}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section id="contact-form" className="px-4 py-12 sm:px-6 sm:py-16">
        <div className="mx-auto grid max-w-[1200px] items-start gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <ContactForm key={intent} defaultIntent={intent} />
          </div>

          <aside className="space-y-5 lg:col-span-5" aria-label="Company contact details">
            <div className="rounded-[30px] border border-[#E4E4E4] bg-white p-7">
              <p className="eyebrow">Company</p>
              <h2 className="mt-2 text-xl font-bold text-[#1A1C1E]">{siteConfig.brand.legalEntityName}</h2>
              <ul className="mt-5 space-y-4 text-sm text-[#444748]">
                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#F49426]" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#1A1C1E]">HireAI enquiries</p>
                    <a href={`mailto:${siteConfig.brand.contactEmail}`} className="text-[#272B69] underline underline-offset-4">
                      {siteConfig.brand.contactEmail}
                    </a>
                    <p className="mt-1 font-semibold text-[#1A1C1E]">General</p>
                    <a href={`mailto:${siteConfig.brand.generalEmail}`} className="text-[#272B69] underline underline-offset-4">
                      {siteConfig.brand.generalEmail}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#F49426]" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#1A1C1E]">Phone</p>
                    <a href={siteConfig.brand.phoneHref} className="text-[#272B69] underline underline-offset-4">
                      {siteConfig.brand.phone}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#F49426]" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#1A1C1E]">Headquarters</p>
                    <address className="not-italic">{siteConfig.brand.headquartersAddress}</address>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#2E7E40]" aria-hidden="true" />
                  <p>
                    Enquiries are handled under our{" "}
                    <Link href="/privacy" className="text-[#272B69] underline underline-offset-4">
                      Privacy Policy
                    </Link>
                    .
                  </p>
                </li>
              </ul>
            </div>
            <div className="rounded-[30px] bg-[#FBF8E9] p-7">
              <Headphones className="h-6 w-6 text-[#F49426]" aria-hidden="true" />
              <h2 className="mt-3 font-bold text-[#1A1C1E]">Candidate with an interview?</h2>
              <p className="mt-1 text-sm text-[#444748]">
                Check the{" "}
                <Link href="/candidate-guide" className="font-semibold text-[#272B69] underline underline-offset-4">
                  Candidate Guide
                </Link>{" "}
                for camera, microphone and browser help first.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
