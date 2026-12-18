"use client";

import { motion } from "framer-motion";
import { Check, Info, Minus } from "lucide-react";
import { ActionLink } from "@/components/ui/ActionLink";
import { comparisonRows, pricingPlans, type PricingPlan } from "@/data/pricing";

function PriceBlock({ plan }: { plan: PricingPlan }) {
  return (
    <div className="flex items-baseline gap-1.5">
      <span className="font-display text-4xl text-[#1A1C1E] sm:text-5xl">
        {plan.currency}
        {plan.priceAmount}
      </span>
      {plan.pricePeriod && <span className="text-sm font-medium text-[#444748]">{plan.pricePeriod}</span>}
    </div>
  );
}

export function PricingPlans() {
  return (
    <section aria-labelledby="plans-heading" className="px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-[1200px]">
        <h2 id="plans-heading" className="sr-only">
          Plans
        </h2>

        <div className="grid items-stretch gap-6 lg:grid-cols-3">
          {pricingPlans.map((plan, i) => {
            const rec = Boolean(plan.recommended);
            return (
              <motion.article
                key={plan.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: i * 0.08 }}
                className={`flex flex-col justify-between rounded-[30px] p-7 sm:p-8 ${
                  rec ? "border-2 border-[#F49426] bg-[#FFFCF5] shadow-[0_20px_40px_-20px_rgba(244,148,38,0.4)] lg:-translate-y-3" : "border border-[#E4E4E4] bg-white"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-2xl font-bold text-[#1A1C1E]">{plan.name}</h3>
                    {rec && <span className="rounded-full bg-[#272B69] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.1em] text-white">Most popular</span>}
                  </div>
                  <p className="mt-2.5 min-h-[48px] text-sm text-[#444748] sm:text-base">{plan.tagline}</p>
                  <div className="mt-6 rounded-2xl border border-[#E4E4E4] bg-[#FAFAFA] p-4">
                    <PriceBlock plan={plan} />
                    <p className="mt-1 text-xs font-medium text-[#444748]">{plan.billingDuration}</p>
                  </div>
                  <p className="mt-5 text-sm text-[#444748]">
                    <strong className="text-[#1A1C1E]">{plan.interviewLimit}</strong> · {plan.jobLimit}
                  </p>
                  <ul className="mt-5 space-y-3 border-t border-[#E4E4E4] pt-5">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-sm text-[#444748]">
                        <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#7DCA86]" aria-hidden="true">
                          <Check className="h-3 w-3 text-[#1A1C1E]" strokeWidth={2.5} />
                        </span>
                        {feat}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-8">
                  <ActionLink href={plan.ctaHref} variant={rec ? "primary" : "secondary"} className="w-full">
                    {plan.ctaLabel}
                  </ActionLink>
                </div>
              </motion.article>
            );
          })}
        </div>

        <p className="mx-auto mt-6 flex max-w-3xl items-start justify-center gap-2 rounded-2xl bg-[#F4F6FA] px-5 py-3.5 text-xs text-[#444748] sm:text-sm">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#272B69]" aria-hidden="true" />
          Prices in Indian rupees. The REST API and MCP server are included on every plan. Need more volume or a custom deployment? Contact sales.
        </p>

        {/* Comparison */}
        <div className="mt-20">
          <h2 className="font-display text-3xl text-[#1A1C1E] sm:text-5xl">
            COMPARE <span className="text-[#F49426]">PLANS.</span>
          </h2>
          <div className="relative mt-8 overflow-x-auto rounded-[30px] border border-[#E4E4E4] bg-white">
            <table className="w-full min-w-[640px] text-left text-sm">
              <caption className="sr-only">Feature comparison across Starter, Growth and Enterprise plans</caption>
              <thead>
                <tr className="border-b border-[#E4E4E4]">
                  <th scope="col" className="p-5 font-semibold text-[#8A8B8C]">
                    Feature
                  </th>
                  {pricingPlans.map((p) => (
                    <th key={p.id} scope="col" className={`p-5 text-base font-bold ${p.recommended ? "text-[#F49426]" : "text-[#1A1C1E]"}`}>
                      {p.name}
                    </th>
                  ))}
                </tr>
              </thead>
              {comparisonRows.map((group) => (
                <tbody key={group.group}>
                  <tr className="bg-[#FAFAFA]">
                    <th scope="colgroup" colSpan={4} className="px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.12em] text-[#272B69]">
                      {group.group}
                    </th>
                  </tr>
                  {group.rows.map((row) => (
                    <tr key={row.label} className="border-t border-[#E4E4E4]">
                      <th scope="row" className="p-5 font-semibold text-[#1A1C1E]">
                        {row.label}
                      </th>
                      {row.values.map((v, i) => (
                        <td key={i} className="p-5 text-[#444748]">
                          {v === true ? (
                            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#7DCA86]">
                              <Check className="h-3.5 w-3.5 text-[#1A1C1E]" strokeWidth={3} aria-hidden="true" />
                              <span className="sr-only">Included</span>
                            </span>
                          ) : v === false ? (
                            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#EFEFEF]">
                              <Minus className="h-3.5 w-3.5 text-[#8A8B8C]" aria-hidden="true" />
                              <span className="sr-only">Not included</span>
                            </span>
                          ) : (
                            <span className="text-xs sm:text-sm">{v}</span>
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              ))}
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
