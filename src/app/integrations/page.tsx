import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { IntegrationsSection } from "@/components/sections/IntegrationsSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { ActionLink } from "@/components/ui/ActionLink";

export const metadata: Metadata = {
  title: "Integrations",
  description:
    "HireAI works with Google Meet, Google Calendar, Gmail SMTP, Amazon SES, WhatsApp, Zoho Recruit and Google Sign-In, plus a REST API and webhooks.",
};

export default function IntegrationsPage() {
  return (
    <>
      <PageHeader
        eyebrow="INTEGRATIONS"
        titlePrefix="WORKS WITH THE TOOLS"
        titleHighlight="YOU ALREADY USE."
        description="Choose any integration to see what it does, how it supports recruitment, what information is exchanged and how to set it up."
        breadcrumbLabel="Integrations"
        actions={
          <ActionLink href="/developers" variant="secondary">
            <span>REST API &amp; webhooks</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </ActionLink>
        }
      />
      <IntegrationsSection showHeader={false} />
      <FinalCtaSection />
    </>
  );
}
