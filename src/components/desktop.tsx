"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useContent } from "@/lib/content-context";
import type { AppId } from "@/lib/types";
import AppGrid from "./app-grid";
import AppWindow from "./app-window";
import { InfoWidget, SelectedWorkPanel } from "./desktop-widgets";
import Dock from "./dock";
import MenuBar from "./menu-bar";
import ProfilePanel from "./profile-panel";
import Toast from "./toast";
import Wallpaper from "./wallpaper";

export default function Desktop() {
  const { experience, education, projects } = useContent();
  const [now, setNow] = useState<Date | null>(null);
  const [openApp, setOpenApp] = useState<AppId | null>(null);
  const [minimized, setMinimized] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<number | null>(null);

  useEffect(() => {
    const tick = () => setNow(new Date());
    const timeout = window.setTimeout(tick, 0);
    const interval = window.setInterval(tick, 15000);

    return () => {
      window.clearTimeout(timeout);
      window.clearInterval(interval);
    };
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimer.current) {
        window.clearTimeout(toastTimer.current);
      }
    };
  }, []);

  const notify = useCallback((message: string) => {
    setToast(message);
    if (toastTimer.current) {
      window.clearTimeout(toastTimer.current);
    }
    toastTimer.current = window.setTimeout(() => setToast(null), 2800);
  }, []);

  const open = useCallback((id: AppId) => {
    setOpenApp(id);
    setMinimized(false);
  }, []);

  const close = useCallback(() => {
    setOpenApp(null);
    setMinimized(false);
  }, []);

  const minimize = useCallback(() => {
    setMinimized(true);
  }, []);

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape" && openApp) {
        close();
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [close, openApp]);

  const currentRole = experience[0];

  return (
    <main className="relative min-h-dvh w-full overflow-x-hidden text-white lg:h-dvh lg:overflow-hidden">
      <Wallpaper />
      <MenuBar now={now} onOpenApp={open} />

      <div className="relative z-10 mx-auto flex min-h-dvh w-full max-w-[1480px] flex-col px-4 pb-28 pt-12 sm:px-8 lg:h-full lg:min-h-0 lg:justify-center lg:px-10 lg:pb-28 lg:pt-14">
        <div className="grid gap-4 lg:grid-cols-[minmax(0,1.15fr)_minmax(360px,0.85fr)] lg:gap-5">
          <div className="flex flex-col gap-4">
            <ProfilePanel onOpenApp={open} />
            <div className="grid grid-cols-2 gap-4">
              <InfoWidget
                label="Currently"
                title={`${currentRole.role} at ${currentRole.company}`}
                detail={currentRole.location}
                onClick={() => open("experience")}
              />
              <InfoWidget
                label="Education"
                title={education.degree}
                detail={`${education.school} · ${education.gpa} GPA`}
                onClick={() => open("resume")}
              />
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <AppGrid onOpenApp={open} />
            <SelectedWorkPanel
              projects={projects}
              onOpenProjects={() => open("projects")}
            />
          </div>
        </div>
      </div>

      <Dock openApp={openApp} minimized={minimized} onOpenApp={open} />

      {openApp && !minimized ? (
        <AppWindow
          key={openApp}
          app={openApp}
          onClose={close}
          onMinimize={minimize}
          onOpenApp={open}
          notify={notify}
        />
      ) : null}

      <Toast key={toast ?? "idle"} message={toast} />
    </main>
  );
}
