"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  BrainCircuit,
  Briefcase,
  Building2,
  ChevronDown,
  ClipboardCheck,
  Compass,
  FileCheck2,
  FileText,
  GraduationCap,
  HelpCircle,
  Info,
  Layers,
  LifeBuoy,
  Lock,
  Mail,
  Menu,
  Mic,
  Plug,
  Rocket,
  Search,
  ShieldAlert,
  Sparkles,
  Users,
  Video,
  X,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { navMenus, type NavIconKey, type NavMenu } from "@/data/navigation";

const ICON_MAP: Record<NavIconKey, typeof Sparkles> = {
  sparkles: Sparkles,
  video: Video,
  brain: BrainCircuit,
  clipboard: ClipboardCheck,
  "shield-alert": ShieldAlert,
  "file-text": FileText,
  users: Users,
  plug: Plug,
  building: Building2,
  graduation: GraduationCap,
  layers: Layers,
  briefcase: Briefcase,
  rocket: Rocket,
  info: Info,
  book: BookOpen,
  help: HelpCircle,
  "life-buoy": LifeBuoy,
  lock: Lock,
  mail: Mail,
  search: Search,
  mic: Mic,
  compass: Compass,
  "file-check": FileCheck2,
};

function isActive(menu: NavMenu, pathname: string) {
  return menu.match.some((m) => pathname === m || pathname.startsWith(`${m}/`));
}

function scrollTopIfHome(pathname: string, e: React.MouseEvent) {
  if (pathname === "/") {
    e.preventDefault();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.history.replaceState(null, "", "/");
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  }
}

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const closeTimer = useRef<number | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(null);
    setMobileOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (mobileOpen) {
        setMobileOpen(false);
        toggleRef.current?.focus();
      }
      setOpen(null);
    };
    const onClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpen(null);
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [mobileOpen]);

  const openMenu = (label: string) => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    setOpen(label);
  };
  const scheduleClose = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setOpen(null), 150);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6">
      <div className="mx-auto max-w-[1260px]">
        <nav
          ref={navRef}
          aria-label="Primary navigation"
          className={`relative flex items-center justify-between gap-3 rounded-full border border-[#E4E4E4] bg-white px-3.5 py-2 transition-shadow sm:px-5 ${
            scrolled
              ? "shadow-[0_14px_38px_rgba(26,28,30,0.16)]"
              : "shadow-[0_8px_24px_rgba(26,28,30,0.08)]"
          }`}
        >
          {/* Left: Official Rooman logo | HIREAI */}
          <Link
            href="/"
            onClick={(e) => scrollTopIfHome(pathname, e)}
            className="flex shrink-0 items-center gap-2.5 rounded-full sm:gap-3"
            aria-label="HireAI by Rooman — return to homepage"
          >
            <img
              src="/brand/Rooman_Logo_Colour_1048px.png"
              alt="Rooman Technologies"
              width={120}
              height={32}
              className="hidden h-7 w-[120px] object-contain sm:block"
            />
            <img
              src="/brand/Rooman_Shield_Icon_180px.png"
              alt="Rooman"
              width={30}
              height={30}
              className="block h-7 w-7 object-contain sm:hidden"
            />
            <span className="h-5 w-px bg-[#E4E4E4]" aria-hidden="true" />
            <span className="font-display text-base tracking-tight text-[#272B69] sm:text-lg">
              {siteConfig.brand.productWordmark}
            </span>
          </Link>

          {/* Centre navigation */}
          <ul className="hidden items-center gap-0.5 xl:flex">
            {navMenus.map((menu) => {
              const active = isActive(menu, pathname);
              const expanded = open === menu.label;
              const base = `relative inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-sm font-semibold transition-colors ${
                active || expanded ? "text-[#1A1C1E]" : "text-[#444748] hover:text-[#1A1C1E]"
              }`;
              const showIndicator = expanded || (active && open === null);
              const indicator = showIndicator && (
                <motion.span
                  layoutId="nav-indicator"
                  className="absolute inset-x-3.5 -bottom-0.5 h-0.5 rounded-full bg-[#F49426]"
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                />
              );
              if (!menu.items) {
                return (
                  <li key={menu.label}>
                    <Link
                      href={menu.href!}
                      onClick={(e) => {
                        if (pathname === "/" && menu.href?.startsWith("/#")) {
                          const target = document.getElementById(menu.href.slice(2));
                          if (target) {
                            e.preventDefault();
                            target.scrollIntoView({ behavior: "smooth" });
                          } else {
                            e.preventDefault();
                            window.dispatchEvent(new CustomEvent("hireai:jump-chapter", { detail: { chapter: 1 } }));
                          }
                        }
                      }}
                      className={base}
                      aria-current={active ? "page" : undefined}
                      onMouseEnter={() => setOpen(null)}
                    >
                      {menu.label}
                      {indicator}
                    </Link>
                  </li>
                );
              }
              const panelId = `nav-panel-${menu.label.toLowerCase().replace(/\s+/g, "-")}`;
              return (
                <li
                  key={menu.label}
                  onMouseEnter={() => openMenu(menu.label)}
                  onMouseLeave={scheduleClose}
                  className="relative"
                >
                  <button
                    type="button"
                    className={base}
                    aria-expanded={expanded}
                    aria-controls={panelId}
                    onClick={() => setOpen(expanded ? null : menu.label)}
                  >
                    {menu.label}
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform ${expanded ? "rotate-180 text-[#F49426]" : ""}`}
                      aria-hidden="true"
                    />
                    {indicator}
                  </button>
                  <AnimatePresence>
                    {expanded && (
                      <motion.div
                        id={panelId}
                        initial={{ opacity: 0, y: 10, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 6, scale: 0.98 }}
                        transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute left-1/2 top-full z-50 w-[min(600px,84vw)] -translate-x-1/2 pt-3"
                      >
                        <div className="rounded-[28px] border border-[#E4E4E4] bg-white p-3 shadow-[0_24px_60px_-12px_rgba(26,28,30,0.28)]">
                          <ul className={`grid gap-1.5 ${menu.items.length > 5 ? "grid-cols-2" : "grid-cols-1"}`}>
                            {menu.items.map((item) => {
                              const current = pathname === item.href;
                              const Icon = item.icon ? ICON_MAP[item.icon] : Sparkles;
                              return (
                                <li key={item.href}>
                                  <Link
                                    href={item.href}
                                    onClick={() => setOpen(null)}
                                    aria-current={current ? "page" : undefined}
                                    className={`group flex items-start gap-3 rounded-2xl px-3.5 py-2.5 transition-colors hover:bg-[#FBF8E9] ${
                                      current ? "bg-[#F4F6FA]" : ""
                                    }`}
                                  >
                                    <span
                                      className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl transition-colors ${
                                        current
                                          ? "bg-[#F49426] text-[#1A1C1E]"
                                          : "bg-[#F4F6FA] text-[#272B69] group-hover:bg-[#F49426] group-hover:text-[#1A1C1E]"
                                      }`}
                                    >
                                      <Icon className="h-4 w-4" aria-hidden="true" />
                                    </span>
                                    <span className="flex flex-col">
                                      <span className="text-sm font-bold text-[#1A1C1E]">{item.label}</span>
                                      {item.description && (
                                        <span className="text-xs text-[#444748]">{item.description}</span>
                                      )}
                                    </span>
                                  </Link>
                                </li>
                              );
                            })}
                          </ul>
                          {menu.footer && (
                            <Link
                              href={menu.footer.href}
                              onClick={() => setOpen(null)}
                              className="mt-2.5 flex items-center justify-between rounded-2xl bg-[#1A1C1E] px-4 py-3 text-sm font-bold text-[#FBF8E9] transition-colors hover:bg-[#272B69]"
                            >
                              {menu.footer.label}
                              <ArrowRight className="h-4 w-4 text-[#F49426]" aria-hidden="true" />
                            </Link>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>

          {/* Right actions */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <Link
              href={siteConfig.routes.signIn}
              className="hidden min-h-[40px] items-center rounded-full px-4 text-sm font-semibold text-[#1A1C1E] transition-colors hover:bg-[#F4F6FA] md:inline-flex"
            >
              Sign In
            </Link>
            <Link
              href={siteConfig.routes.startFree}
              className="hidden min-h-[40px] items-center gap-1.5 rounded-full bg-[#F49426] px-5 text-sm font-bold text-[#1A1C1E] transition-colors hover:bg-[#E08218] sm:inline-flex"
            >
              Start for Free
            </Link>
            <button
              ref={toggleRef}
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E4E4E4] bg-[#FAFAFA] text-[#1A1C1E] hover:bg-[#EFEFEF] xl:hidden"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-menu"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              onClick={() => setMobileOpen((p) => !p)}
            >
              {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
            </button>
          </div>
        </nav>

        {/* Mobile / tablet drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              id="mobile-nav-menu"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="mt-2 max-h-[calc(100svh-5.5rem)] overflow-y-auto rounded-[28px] border border-[#E4E4E4] bg-white p-3 shadow-[0_18px_45px_rgba(26,28,30,0.2)] xl:hidden"
            >
              <ul className="flex flex-col gap-1">
                {navMenus.map((menu) => {
                  const active = isActive(menu, pathname);
                  if (!menu.items) {
                    return (
                      <li key={menu.label}>
                        <Link
                          href={menu.href!}
                          onClick={() => setMobileOpen(false)}
                          className={`flex min-h-[46px] items-center rounded-2xl px-4 text-base font-bold ${
                            active ? "bg-[#FBF8E9] text-[#1A1C1E]" : "text-[#1A1C1E] hover:bg-[#F4F6FA]"
                          }`}
                        >
                          {menu.label}
                        </Link>
                      </li>
                    );
                  }
                  const expanded = mobileSection === menu.label;
                  return (
                    <li key={menu.label}>
                      <button
                        type="button"
                        onClick={() => setMobileSection(expanded ? null : menu.label)}
                        aria-expanded={expanded}
                        className={`flex min-h-[46px] w-full items-center justify-between rounded-2xl px-4 text-base font-bold ${
                          active ? "bg-[#FBF8E9]" : "hover:bg-[#F4F6FA]"
                        } text-[#1A1C1E]`}
                      >
                        {menu.label}
                        <ChevronDown
                          className={`h-4 w-4 transition-transform ${expanded ? "rotate-180 text-[#F49426]" : ""}`}
                          aria-hidden="true"
                        />
                      </button>
                      <AnimatePresence initial={false}>
                        {expanded && (
                          <motion.ul
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden pl-2"
                          >
                            {[...menu.items, ...(menu.footer ? [menu.footer] : [])].map((item) => {
                              const Icon = item.icon ? ICON_MAP[item.icon] : ArrowRight;
                              return (
                                <li key={item.href}>
                                  <Link
                                    href={item.href}
                                    onClick={() => setMobileOpen(false)}
                                    className={`flex min-h-[44px] items-center gap-2.5 rounded-2xl px-3.5 text-sm font-semibold ${
                                      pathname === item.href ? "text-[#F49426]" : "text-[#444748]"
                                    } hover:bg-[#F4F6FA]`}
                                  >
                                    <Icon className="h-4 w-4 text-[#272B69]" aria-hidden="true" />
                                    {item.label}
                                  </Link>
                                </li>
                              );
                            })}
                          </motion.ul>
                        )}
                      </AnimatePresence>
                    </li>
                  );
                })}
              </ul>
              <div className="mt-3 grid gap-2 border-t border-[#E4E4E4] pt-3 sm:grid-cols-2">
                <Link
                  href={siteConfig.routes.signIn}
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-[#1A1C1E] font-semibold text-[#1A1C1E]"
                >
                  Sign In
                </Link>
                <Link
                  href={siteConfig.routes.startFree}
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#F49426] font-bold text-[#1A1C1E]"
                >
                  Start for Free →
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
