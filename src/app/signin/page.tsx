import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { SignInForm } from "@/components/forms/SignInForm";

export const metadata: Metadata = {
  title: "Sign In",
  description: "Sign in to your HireAI recruitment workspace.",
};

export default function SignInPage() {
  return (
    <>
      <PageHeader
        eyebrow="HIREAI WORKSPACE"
        titlePrefix="SIGN IN TO"
        titleHighlight="HIREAI."
        description="Access your organisation's recruitment pipelines, candidate recordings and evaluation reports."
        breadcrumbLabel="Sign In"
      />
      <section className="py-12 sm:py-16 px-4 sm:px-6">
        <SignInForm />
      </section>
    </>
  );
}
