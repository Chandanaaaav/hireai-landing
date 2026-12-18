"use client";

import type { ReactNode } from "react";

interface SilverLaptopFrameProps {
  children: ReactNode;
  className?: string;
}

/**
 * Brushed silver aluminum pro laptop hardware frame with zero internal clutter,
 * uniform webcam bezel, machined front lip thumb notch, and soft studio shadow.
 */
export function SilverLaptopFrame({ children, className = "" }: SilverLaptopFrameProps) {
  return (
    <div className={`relative mx-auto select-none px-[3%] ${className}`}>
      {/* Lid Chassis */}
      <div className="relative rounded-t-[20px] border border-[#D4D8DF]/80 bg-gradient-to-b from-[#ECEEF2] via-[#C9CED6] to-[#A8AFB9] p-[4px] shadow-[0_32px_70px_-16px_rgba(0,0,0,0.75)] sm:rounded-t-[24px] sm:p-[5px]">
        {/* Inner Black Glass Bezel */}
        <div className="relative overflow-hidden rounded-t-[15px] bg-[#0A0B0D] p-[8px] pt-[14px] sm:rounded-t-[18px] sm:p-[11px] sm:pt-[18px]">
          {/* Webcam dot */}
          <div
            className="absolute left-1/2 top-[5px] flex -translate-x-1/2 items-center gap-1.5 sm:top-[6px]"
            aria-hidden="true"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#1E222A] ring-1 ring-white/10" />
            <span className="h-1 w-1 rounded-full bg-[#3A6F8F]/70" />
          </div>

          {/* Active Interactive Display Cavity */}
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[8px] bg-[#FAFAFA] shadow-inner sm:rounded-[10px]">
            {children}
          </div>
        </div>
      </div>

      {/* Hinge Shadow Line */}
      <div className="mx-auto h-[4px] w-[96%] bg-gradient-to-r from-[#23262B] via-[#101215] to-[#23262B]" />

      {/* Machined Aluminum Bottom Base Lip */}
      <div className="relative -mx-[3%] h-[14px] rounded-b-[14px] border-t border-white/60 bg-gradient-to-b from-[#E5E8ED] via-[#BDC3CC] to-[#8C939E] shadow-[0_18px_36px_rgba(0,0,0,0.65)] sm:h-[18px] sm:rounded-b-[18px]">
        {/* Center Thumb Opening Notch */}
        <div className="mx-auto h-[6px] w-[16%] rounded-b-lg border-x border-b border-black/15 bg-gradient-to-b from-[#9CA3AE] to-[#B8BFC9] sm:h-[7px]" />
      </div>

      {/* Subtle studio tabletop reflection */}
      <div
        className="mx-auto mt-1 h-4 w-[86%] rounded-full bg-[#FBF8E9]/10 blur-xl"
        aria-hidden="true"
      />
    </div>
  );
}
