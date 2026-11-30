"use client";

import Image from "next/image";
import { useContent } from "@/lib/content-context";

export default function Wallpaper() {
  const { profile } = useContent();
  const wallpaper = profile.wallpaper;

  return (
    <div
      className="pointer-events-none fixed inset-0 overflow-hidden bg-[#05070d]"
      aria-hidden
    >
      {wallpaper ? (
        <Image
          src={wallpaper}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      ) : null}

      {wallpaper ? (
        <>
          <div className="absolute inset-0 bg-[#05070d]/25" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,7,14,0.45),rgba(4,7,14,0.04)_38%,rgba(4,7,14,0.38))]" />
        </>
      ) : (
        <>
          <div className="absolute -left-[20%] -top-[20%] h-[70%] w-[80%] rounded-full bg-[#7c3aed]/60 blur-[90px] animate-drift" />
          <div className="absolute -right-[20%] top-[10%] h-[65%] w-[75%] rounded-full bg-[#db2777]/45 blur-[100px] animate-drift [animation-delay:-6s]" />
          <div className="absolute -bottom-[20%] left-[10%] h-[55%] w-[75%] rounded-full bg-[#0ea5e9]/40 blur-[100px] animate-drift [animation-delay:-12s]" />
        </>
      )}

      <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_0%,transparent_20%,rgba(0,0,0,0.45)_100%)]" />
      <div className="noise absolute inset-0" />
    </div>
  );
}
