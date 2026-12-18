import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { footerColumns } from "@/data/navigation";
import { Reveal, ScrollUnmask, Stagger, StaggerItem } from "@/components/ui/motion";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="dark-panel mt-16 overflow-hidden rounded-t-[40px] bg-[#1A1C1E] text-[#FBF8E9] sm:mt-24">
      <div className="mx-auto max-w-[1240px] px-5 pb-8 pt-14 sm:px-8 sm:pt-18">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-3">
            <Link href="/" className="inline-flex items-center gap-3 rounded-lg" aria-label="HireAI by Rooman — go to the homepage">
              <img src="/brand/Rooman_Logo_Light_on_Dark.svg" alt="" width={156} height={42} className="h-10 w-[156px] object-contain object-left" />
            </Link>
            <p className="font-display mt-5 text-sm tracking-wide text-[#FBF8E9]">{siteConfig.brand.productWordmark}</p>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-[#D0D2D4]">
              AI interviews, proctoring and shortlisting, by Rooman Technologies. Hire in hours, not weeks.
            </p>
            <address className="mt-5 space-y-2 text-sm not-italic text-[#D0D2D4]">
              <a href={`mailto:${siteConfig.brand.contactEmail}`} className="flex items-center gap-2 transition-colors hover:text-[#F49426]">
                <Mail className="h-4 w-4 shrink-0 text-[#F49426]" aria-hidden="true" />
                {siteConfig.brand.contactEmail}
              </a>
              <a href={siteConfig.brand.phoneHref} className="flex items-center gap-2 transition-colors hover:text-[#F49426]">
                <Phone className="h-4 w-4 shrink-0 text-[#F49426]" aria-hidden="true" />
                +91 80694 51000
              </a>
              <span className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F49426]" aria-hidden="true" />
                <span>#30, 12th Main, 1st Stage, Rajajinagar, Bengaluru 560 010</span>
              </span>
            </address>
            <ul className="mt-5 flex flex-wrap gap-2" aria-label="Rooman on social media">
              {siteConfig.social.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[36px] items-center rounded-full border border-white/15 px-3 text-xs font-semibold text-[#D0D2D4] transition-colors hover:border-[#F49426] hover:text-[#F49426]"
                  >
                    {s.label}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>

          <Stagger className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-9 lg:grid-cols-6" stagger={0.07} delay={0.1}>
            {footerColumns.map((column) => (
              <StaggerItem key={column.heading}>
                <h2 className="text-xs font-bold uppercase tracking-[0.12em] text-[#F49426]">{column.heading}</h2>
                <ul className="mt-4 space-y-2.5">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      {link.external ? (
                        <a href={link.href} target="_blank" rel="noopener noreferrer" className="inline-block py-0.5 text-sm text-[#D0D2D4] transition-colors hover:text-[#FBF8E9]">
                          {link.label}
                          <span className="sr-only"> (opens in a new tab)</span>
                        </a>
                      ) : (
                        <Link href={link.href} className="inline-block py-0.5 text-sm text-[#D0D2D4] transition-colors hover:text-[#FBF8E9]">
                          {link.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </StaggerItem>
            ))}
          </Stagger>
        </div>

        <div className="pointer-events-none mt-12 select-none sm:mt-16" aria-hidden="true">
          <ScrollUnmask>
            <img src="/brand/Rooman_Wordmark_Watermark.svg" alt="" width={1328} height={275} loading="lazy" className="h-auto w-full max-w-full object-contain" />
          </ScrollUnmask>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-[#A3A5A8] sm:flex-row sm:items-center">
          <p>
            © {currentYear} {siteConfig.brand.legalEntityName}. All rights reserved.
          </p>
          <p className="font-semibold uppercase tracking-[0.1em]">{siteConfig.brand.locationLabel}</p>
        </div>
      </div>
    </footer>
  );
}
