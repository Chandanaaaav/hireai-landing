"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FeaturePreview } from "@/components/product/FeaturePreview";
import type { SolutionItem } from "@/data/solutions";

/** Interactive product demonstration: tabbed previews tailored to one solution. */
export function SolutionDemo({ demo }: { demo: SolutionItem["demo"] }) {
  const [active, setActive] = useState(0);
  return (
    <div className="dark-panel rounded-[40px] bg-[#1A1C1E] p-5 sm:p-8">
      <div role="tablist" aria-label="Product demonstration" className="flex flex-wrap gap-2">
        {demo.map((d, i) => (
          <button
            key={d.label}
            id={`demo-tab-${i}`}
            role="tab"
            type="button"
            aria-selected={i === active}
            aria-controls="demo-panel"
            onClick={() => setActive(i)}
            className={`min-h-[40px] rounded-full px-4 text-sm font-bold transition-colors ${
              i === active ? "bg-[#F49426] text-[#1A1C1E]" : "bg-white/5 text-[#FBF8E9] hover:bg-white/10"
            }`}
          >
            {i + 1}. {d.label}
          </button>
        ))}
      </div>
      <div id="demo-panel" role="tabpanel" aria-labelledby={`demo-tab-${active}`} className="mt-6" style={{ perspective: 1100 }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, rotateY: -16, x: 30 }}
            animate={{ opacity: 1, rotateY: 0, x: 0 }}
            exit={{ opacity: 0, rotateY: 12, x: -20 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto max-w-md"
          >
            <FeaturePreview kind={demo[active].preview} />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
