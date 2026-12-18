import type { ReactNode } from "react";

/** Warm-white product window used for every interface preview (24px media radius). */
export function ProductFrame({
  title,
  children,
  className = "",
  dark = false,
}: {
  title: string;
  children: ReactNode;
  className?: string;
  dark?: boolean;
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-[24px] border ${
        dark ? "border-white/10 bg-[#25282B] text-[#FBF8E9]" : "border-[#E4E4E4] bg-[#FBFAF6] text-[#1A1C1E]"
      } shadow-[0_30px_60px_-20px_rgba(0,0,0,0.45)] ${className}`}
    >
      <div className={`flex items-center justify-between gap-3 border-b px-4 py-2.5 ${dark ? "border-white/10" : "border-[#E4E4E4]"}`}>
        <div className="flex items-center gap-2 min-w-0">
          <span className="flex gap-1" aria-hidden="true">
            <span className="h-2 w-2 rounded-full bg-[#EB9288]" />
            <span className="h-2 w-2 rounded-full bg-[#F9D460]" />
            <span className="h-2 w-2 rounded-full bg-[#7DCA86]" />
          </span>
          <span className="truncate text-[11px] font-bold uppercase tracking-[0.1em] text-[#F49426]">{title}</span>
        </div>
        <span className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${dark ? "bg-white/10 text-[#D0D2D4]" : "bg-[#EFEFEF] text-[#8A8B8C]"}`}>
          Demo data
        </span>
      </div>
      <div className="p-4 sm:p-5">{children}</div>
    </div>
  );
}

const AVATAR_BY_INITIALS: Record<string, { src: string; name: string }> = {
  AR: { src: "/people/ananya-interview.jpg", name: "Ananya Rao" },
  KM: { src: "/people/karthik-interview.jpg", name: "Karthik Menon" },
  MN: { src: "/people/meera.jpg", name: "Meera Nair" },
  RV: { src: "/people/rahul.jpg", name: "Rahul Verma" },
};

export function Avatar({
  initials,
  colour,
  size = 36,
  src,
  alt,
}: {
  initials: string;
  colour: string;
  size?: number;
  src?: string;
  alt?: string;
}) {
  const mapped = AVATAR_BY_INITIALS[initials];
  const imgSrc = src ?? mapped?.src;
  const label = alt ?? mapped?.name ?? "Candidate portrait";

  return (
    <span
      style={{ backgroundColor: colour, width: size, height: size }}
      className="relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full ring-1 ring-black/10"
    >
      {imgSrc ? (
        <img
          src={imgSrc}
          alt={label}
          className="h-full w-full object-cover object-top"
          loading="lazy"
        />
      ) : (
        <span className="h-full w-full bg-[#2B2F36]" aria-hidden="true" />
      )}
    </span>
  );
}
