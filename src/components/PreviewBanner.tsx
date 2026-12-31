"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, GitBranch, X } from "lucide-react";
import type { DeploymentInfo } from "@/lib/vercelEnv";

export function PreviewBanner({ info }: { info: DeploymentInfo }) {
  const [dismissed, setDismissed] = React.useState(false);

  if (!info.showBanner) return null;

  return (
    <AnimatePresence>
      {!dismissed && (
        <motion.aside
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          aria-label="Preview environment indicator"
          className="fixed bottom-4 left-4 z-[65] flex max-w-[calc(100vw-2rem)] flex-wrap items-center gap-2.5 rounded-full border border-amber-400/35 bg-[#0b0d0e]/92 px-3.5 py-2 text-[11px] text-[#f1f5f6] shadow-[0_12px_36px_-10px_rgba(0,0,0,0.85)] backdrop-blur-xl"
        >
          <span className="inline-flex items-center gap-1.5 font-mono font-semibold tracking-[0.14em] text-amber-300 uppercase">
            <span className="h-2 w-2 rounded-full bg-amber-400 shadow-[0_0_8px_#fbbf24]" />
            {info.bannerLabel}
          </span>

          {info.branch ? (
            <span className="inline-flex items-center gap-1 border-l border-white/15 pl-2.5 font-mono text-[#d4d4d4]">
              <GitBranch className="h-3 w-3 text-[#62c8d4]" />
              {info.branch}
            </span>
          ) : null}

          {info.commitSha ? (
            <span className="hidden font-mono text-[#8d8d8d] sm:inline">
              #{info.commitSha}
            </span>
          ) : null}

          {info.productionUrl && !info.isProduction ? (
            <a
              href={info.productionUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 border-l border-white/15 pl-2.5 font-medium text-[#62c8d4] transition hover:text-white"
            >
              Live <ArrowUpRight className="h-3 w-3" />
            </a>
          ) : null}

          <button
            type="button"
            aria-label="Dismiss preview banner"
            onClick={() => setDismissed(true)}
            className="ml-0.5 flex h-5 w-5 items-center justify-center rounded-full text-[#8d8d8d] transition hover:bg-white/10 hover:text-white"
          >
            <X className="h-3 w-3" />
          </button>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
