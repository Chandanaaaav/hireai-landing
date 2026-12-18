import Link from "next/link";
import type { ReactNode } from "react";

type ActionVariant = "primary" | "secondary" | "dark" | "outline-light" | "subtle";

interface ActionLinkProps {
  href: string;
  children: ReactNode;
  variant?: ActionVariant;
  external?: boolean;
  className?: string;
  onClick?: () => void;
}

const variantClasses: Record<ActionVariant, string> = {
  primary:
    "bg-[#F49426] hover:bg-[#E08218] text-[#1A1C1E] border border-[#F49426] shadow-xs",
  secondary:
    "bg-white hover:bg-[#F4F6FA] text-[#1A1C1E] border border-[#1A1C1E]",
  dark: "bg-[#1A1C1E] hover:bg-[#2E3135] text-[#FBF8E9] border border-[#1A1C1E]",
  "outline-light":
    "bg-transparent hover:bg-white/10 text-[#FBF8E9] border border-[#FBF8E9]/40",
  subtle:
    "bg-white hover:bg-[#F4F6FA] text-[#1A1C1E] border border-[#E4E4E4]",
};

export function ActionLink({
  href,
  children,
  variant = "primary",
  external = false,
  className = "",
  onClick,
}: ActionLinkProps) {
  const baseClasses =
    "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-colors duration-150 min-h-[44px] px-6 py-2.5 text-sm sm:text-base whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2";
  const combined = `${baseClasses} ${variantClasses[variant]} ${className}`;

  if (external || href.startsWith("http") || href.startsWith("mailto:")) {
    return (
      <a
        href={href}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
        className={combined}
        onClick={onClick}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={combined} onClick={onClick}>
      {children}
    </Link>
  );
}
