"use client";

import type { AppId } from "@/lib/types";
import AppContent from "./app-content";
import { appVisuals } from "./app-visuals";
import { HomeIcon } from "./icons";

type MobileAppWindowProps = {
  app: AppId;
  onClose: () => void;
  onOpenApp: (id: AppId) => void;
  notify: (message: string) => void;
};

export default function MobileAppWindow({
  app,
  onClose,
  onOpenApp,
  notify,
}: MobileAppWindowProps) {
  const title = appVisuals[app].label;

  return (
    <div
      className="app-surface animate-window-in absolute inset-0 z-30"
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div className="absolute inset-0 bg-[#080a10]" />
      <div className="absolute inset-0 bg-[radial-gradient(120%_60%_at_20%_0%,rgba(56,189,248,0.16),transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(90%_50%_at_90%_100%,rgba(124,58,237,0.16),transparent_60%)]" />

      <div className="relative flex h-full flex-col">
        <header className="flex items-center gap-3 px-5 pb-4 pt-[calc(env(safe-area-inset-top,0px)+58px)]">
          <h2 className="text-[26px] font-semibold tracking-[-0.025em]">
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Back to home screen"
            className="glass ml-auto inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-[11.5px] font-semibold text-white/75 transition active:scale-95"
          >
            <HomeIcon className="h-4 w-4" />
            Home
          </button>
        </header>

        <div className="no-scrollbar min-h-0 flex-1 overflow-y-auto px-5 pb-24">
          <AppContent app={app} onOpenApp={onOpenApp} notify={notify} />
        </div>
      </div>
    </div>
  );
}
