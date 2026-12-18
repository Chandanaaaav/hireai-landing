"use client";

import { useState, type FormEvent } from "react";
import { AlertCircle, CheckCircle2, Loader2, Mail } from "lucide-react";
import { siteConfig } from "@/config/site";

interface FormValues {
  fullName: string;
  workEmail: string;
  organisation: string;
  intent: string;
  teamSize: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  workEmail?: string;
  organisation?: string;
  message?: string;
}

const initialIntentLabel: Record<string, string> = {
  start: "Start for free",
  demo: "Request a demo",
  sales: "Sales enquiry",
  starter: "Starter plan enquiry",
  growth: "Growth plan enquiry",
  enterprise: "Enterprise / Sales enquiry",
  integration: "Custom integration enquiry",
  careers: "Careers / Open roles enquiry",
  api: "Developer / API access request",
  candidate: "Candidate support",
  support: "Technical support",
};

export function ContactForm({ defaultIntent = "demo" }: { defaultIntent?: string }) {
  const resolvedIntent = initialIntentLabel[defaultIntent]
    ? defaultIntent
    : "demo";

  const [values, setValues] = useState<FormValues>({
    fullName: "",
    workEmail: "",
    organisation: "",
    intent: resolvedIntent,
    teamSize: "11-50",
    message: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState<string>("");

  const endpointConfigured = Boolean(siteConfig.api.contactSubmitEndpoint);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (values.fullName.trim().length < 2) {
      next.fullName = "Please enter your full name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.workEmail.trim())) {
      next.workEmail = "Please enter a valid work email address.";
    }
    if (values.organisation.trim().length < 2) {
      next.organisation = "Please enter your organisation or company name.";
    }
    if (values.message.trim().length < 10) {
      next.message = "Please add a short note (at least 10 characters) about your hiring needs.";
    }
    return next;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    if (!endpointConfigured) {
      setStatus("error");
      setFeedback(
        "No backend submission endpoint is configured in this frontend build (set NEXT_PUBLIC_CONTACT_API_URL). Please email your request directly using the button below."
      );
      return;
    }

    setStatus("loading");
    setFeedback("");

    try {
      const response = await fetch(siteConfig.api.contactSubmitEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }

      setStatus("success");
      setFeedback(
        "Your request has been received by the HireAI team. We will respond shortly."
      );
      setValues({
        fullName: "",
        workEmail: "",
        organisation: "",
        intent: resolvedIntent,
        teamSize: "11-50",
        message: "",
      });
    } catch {
      setStatus("error");
      setFeedback(
        `We could not submit your request right now. Please write directly to ${siteConfig.brand.contactEmail}.`
      );
    }
  };

  const mailtoSubject = encodeURIComponent(
    `[HireAI] ${initialIntentLabel[values.intent] ?? "Enquiry"} — ${values.organisation || "Organisation"}`
  );
  const mailtoBody = encodeURIComponent(
    `Name: ${values.fullName}\nEmail: ${values.workEmail}\nOrganisation: ${values.organisation}\nTeam size: ${values.teamSize}\n\n${values.message}`
  );

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-[30px] border border-[#E4E4E4] bg-white p-6 sm:p-10 space-y-5"
    >
      {!endpointConfigured && (
        <div
          role="note"
          className="rounded-2xl border border-[#F49426]/50 bg-[#FFFCF5] p-4 text-xs sm:text-sm text-[#1A1C1E]"
        >
          <strong>Development Preview Notice:</strong> Form validation and loading states are active, while backend submission awaits{" "}
          <code className="rounded bg-[#EFEFEF] px-1.5 py-0.5 text-xs">
            NEXT_PUBLIC_CONTACT_API_URL
          </code>{" "}
          configuration. You can also send your enquiry directly via email below.
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="contact-name" className="block text-sm font-semibold text-[#1A1C1E]">
            Full Name <span className="text-[#CF3E2A]">*</span>
          </label>
          <input
            id="contact-name"
            name="fullName"
            type="text"
            required
            value={values.fullName}
            onChange={(e) => setValues({ ...values, fullName: e.target.value })}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? "contact-name-error" : undefined}
            className="mt-1.5 w-full rounded-2xl border border-[#E4E4E4] bg-[#FAFAFA] px-4 py-3 text-sm text-[#1A1C1E] focus:border-[#272B69] focus:bg-white focus:outline-none"
            placeholder="Priya Nair"
          />
          {errors.fullName && (
            <p id="contact-name-error" className="mt-1.5 text-xs font-medium text-[#CF3E2A]">
              {errors.fullName}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contact-email" className="block text-sm font-semibold text-[#1A1C1E]">
            Work Email <span className="text-[#CF3E2A]">*</span>
          </label>
          <input
            id="contact-email"
            name="workEmail"
            type="email"
            required
            value={values.workEmail}
            onChange={(e) => setValues({ ...values, workEmail: e.target.value })}
            aria-invalid={Boolean(errors.workEmail)}
            aria-describedby={errors.workEmail ? "contact-email-error" : undefined}
            className="mt-1.5 w-full rounded-2xl border border-[#E4E4E4] bg-[#FAFAFA] px-4 py-3 text-sm text-[#1A1C1E] focus:border-[#272B69] focus:bg-white focus:outline-none"
            placeholder="name@company.com"
          />
          {errors.workEmail && (
            <p id="contact-email-error" className="mt-1.5 text-xs font-medium text-[#CF3E2A]">
              {errors.workEmail}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="contact-org" className="block text-sm font-semibold text-[#1A1C1E]">
            Organisation <span className="text-[#CF3E2A]">*</span>
          </label>
          <input
            id="contact-org"
            name="organisation"
            type="text"
            required
            value={values.organisation}
            onChange={(e) => setValues({ ...values, organisation: e.target.value })}
            aria-invalid={Boolean(errors.organisation)}
            aria-describedby={errors.organisation ? "contact-org-error" : undefined}
            className="mt-1.5 w-full rounded-2xl border border-[#E4E4E4] bg-[#FAFAFA] px-4 py-3 text-sm text-[#1A1C1E] focus:border-[#272B69] focus:bg-white focus:outline-none"
            placeholder="Acme India Pvt Ltd"
          />
          {errors.organisation && (
            <p id="contact-org-error" className="mt-1.5 text-xs font-medium text-[#CF3E2A]">
              {errors.organisation}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contact-intent" className="block text-sm font-semibold text-[#1A1C1E]">
            Enquiry Type
          </label>
          <select
            id="contact-intent"
            name="intent"
            value={values.intent}
            onChange={(e) => setValues({ ...values, intent: e.target.value })}
            className="mt-1.5 w-full rounded-2xl border border-[#E4E4E4] bg-[#FAFAFA] px-4 py-3 text-sm text-[#1A1C1E] focus:border-[#272B69] focus:bg-white focus:outline-none"
          >
            {Object.entries(initialIntentLabel).map(([key, label]) => (
              <option key={key} value={key}>
                {label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="contact-team" className="block text-sm font-semibold text-[#1A1C1E]">
          Hiring Team Size
        </label>
        <select
          id="contact-team"
          name="teamSize"
          value={values.teamSize}
          onChange={(e) => setValues({ ...values, teamSize: e.target.value })}
          className="mt-1.5 w-full rounded-2xl border border-[#E4E4E4] bg-[#FAFAFA] px-4 py-3 text-sm text-[#1A1C1E] focus:border-[#272B69] focus:bg-white focus:outline-none"
        >
          <option value="1-10">1–10 recruiters / hiring managers</option>
          <option value="11-50">11–50 recruiters / hiring managers</option>
          <option value="51-200">51–200 recruiters / hiring managers</option>
          <option value="200+">200+ enterprise / campus hiring team</option>
        </select>
      </div>

      <div>
        <label htmlFor="contact-message" className="block text-sm font-semibold text-[#1A1C1E]">
          How can we help? <span className="text-[#CF3E2A]">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          required
          value={values.message}
          onChange={(e) => setValues({ ...values, message: e.target.value })}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
          className="mt-1.5 w-full rounded-2xl border border-[#E4E4E4] bg-[#FAFAFA] px-4 py-3 text-sm text-[#1A1C1E] focus:border-[#272B69] focus:bg-white focus:outline-none"
          placeholder="Tell us about your open roles, monthly candidate volume or integration requirements..."
        />
        {errors.message && (
          <p id="contact-message-error" className="mt-1.5 text-xs font-medium text-[#CF3E2A]">
            {errors.message}
          </p>
        )}
      </div>

      {status === "success" && (
        <div
          role="status"
          className="flex items-start gap-2.5 rounded-2xl bg-[#7DCA86]/25 border border-[#2E7E40]/30 p-4 text-sm text-[#1A1C1E]"
        >
          <CheckCircle2 className="h-5 w-5 shrink-0 text-[#2E7E40]" aria-hidden="true" />
          <p>{feedback}</p>
        </div>
      )}

      {status === "error" && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-2xl bg-[#EB9288]/25 border border-[#CF3E2A]/30 p-4 text-sm text-[#1A1C1E]"
        >
          <AlertCircle className="h-5 w-5 shrink-0 text-[#CF3E2A]" aria-hidden="true" />
          <p>{feedback}</p>
        </div>
      )}

      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
        <button
          type="submit"
          disabled={status === "loading"}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#F49426] hover:bg-[#E08218] disabled:opacity-60 text-[#1A1C1E] font-semibold text-base min-h-[46px] px-7 py-2.5 transition-colors cursor-pointer"
        >
          {status === "loading" && (
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          )}
          <span>{status === "loading" ? "Sending..." : "Submit Request"}</span>
        </button>

        <a
          href={`mailto:${siteConfig.brand.contactEmail}?subject=${mailtoSubject}&body=${mailtoBody}`}
          className="inline-flex items-center justify-center gap-2 rounded-full border border-[#1A1C1E] bg-white hover:bg-[#F4F6FA] text-[#1A1C1E] font-semibold text-sm min-h-[46px] px-6 py-2.5 transition-colors"
        >
          <Mail className="h-4 w-4" aria-hidden="true" />
          <span>Email {siteConfig.brand.contactEmail}</span>
        </a>
      </div>
    </form>
  );
}
