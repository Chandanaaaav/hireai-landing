import Link from "next/link";
import type { ReactNode } from "react";

interface Crumb {
  label: string;
  href?: string;
}

interface PageHeaderProps {
  eyebrow: string;
  titlePrefix: string;
  titleHighlight?: string;
  titleSuffix?: string;
  description: string;
  breadcrumbLabel?: string;
  breadcrumbs?: Crumb[];
  actions?: ReactNode;
  /** Optional product visual / 3D stage shown beside the heading */
  visual?: ReactNode;
  /** Calm variant for legal documents */
  calm?: boolean;
}

export function PageHeader({
  eyebrow,
  titlePrefix,
  titleHighlight,
  titleSuffix,
  description,
  breadcrumbLabel,
  breadcrumbs,
  actions,
  visual,
  calm = false,
}: PageHeaderProps) {
  const crumbs: Crumb[] = breadcrumbs ?? (breadcrumbLabel ? [{ label: breadcrumbLabel }] : []);
  return (
    <section className="rounded-b-[40px] bg-[#EFEFEF] px-4 pb-14 pt-28 sm:px-6 sm:pb-20 sm:pt-32">
      <div className={`mx-auto max-w-[1200px] ${visual ? "grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]" : ""}`}>
        <div className={calm ? "" : "animate-rise"}>
          {crumbs.length > 0 && (
            <nav aria-label="Breadcrumb" className="mb-4 text-xs text-[#444748] sm:text-sm">
              <ol className="flex flex-wrap items-center gap-2">
                <li>
                  <Link href="/" className="underline-offset-4 hover:text-[#1A1C1E] hover:underline">
                    Home
                  </Link>
                </li>
                {crumbs.map((c, i) => (
                  <li key={c.label} className="flex items-center gap-2">
                    <span aria-hidden="true">/</span>
                    {c.href && i < crumbs.length - 1 ? (
                      <Link href={c.href} className="underline-offset-4 hover:text-[#1A1C1E] hover:underline">
                        {c.label}
                      </Link>
                    ) : (
                      <span className="font-semibold text-[#1A1C1E]" aria-current="page">
                        {c.label}
                      </span>
                    )}
                  </li>
                ))}
              </ol>
            </nav>
          )}

          <p className="eyebrow">{eyebrow}</p>
          <h1 className={`font-display mt-3 max-w-4xl text-[#1A1C1E] ${calm ? "text-4xl sm:text-5xl" : "text-4xl sm:text-5xl lg:text-[64px]"}`}>
            {titlePrefix} {titleHighlight && <span className="text-[#F49426]">{titleHighlight}</span>} {titleSuffix}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#444748] sm:text-lg">{description}</p>
          {actions && <div className="mt-8 flex flex-wrap gap-3">{actions}</div>}
        </div>
        {visual && <div className="animate-rise [animation-delay:150ms]">{visual}</div>}
      </div>
    </section>
  );
}
