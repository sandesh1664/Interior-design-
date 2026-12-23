"use client";

import Image from "next/image";
import { useRef } from "react";

/** "Watch our story" — a short walkthrough rendered from the studio's concept imagery. */
export function Film() {
  const dialog = useRef<HTMLDialogElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const open = () => {
    dialog.current!.showModal();
    video.current!.currentTime = 0;
    video.current!.play().catch(() => {}); // autoplay may be refused; native controls remain
  };
  return (
    <>
      <button type="button" onClick={open} aria-haspopup="dialog" className="group relative block aspect-video h-full w-full cursor-pointer overflow-hidden rounded-2xl text-left lg:aspect-auto lg:min-h-80">
        <Image src="/images/lounge-warm.jpg" alt="Cream armchair beside a travertine table in warm light" fill sizes="(min-width:1024px) 55vw, 100vw" className="object-cover transition-transform duration-1000 group-hover:scale-105" />
        <span className="absolute inset-0 m-auto grid h-16 w-16 place-items-center rounded-full bg-cream text-cocoa shadow-xl transition-transform duration-500 group-hover:scale-110">
          <svg width="14" height="16" viewBox="0 0 14 16" fill="currentColor" aria-hidden="true"><path d="M1 0l13 8-13 8z" /></svg>
        </span>
        <span className="absolute bottom-4 left-4 rounded-full bg-cocoa-deep/80 px-4 py-1.5 text-xs font-semibold text-cream">Watch our design walkthrough</span>
      </button>
      <dialog ref={dialog} className="modal" aria-label="Design walkthrough film" onClose={() => video.current?.pause()} onClick={(e) => e.target === dialog.current && dialog.current?.close()}>
        <div className="overflow-hidden rounded-2xl bg-cocoa-deep p-2 text-cream">
          <video ref={video} src="/video/walkthrough.mp4" poster="/images/lounge-warm.jpg" controls muted playsInline preload="none" className="block max-h-[78dvh] w-full rounded-xl" />
          <div className="flex items-center justify-between px-3 py-2">
            <p className="text-xs text-cream/70">Design concept visuals · no sound</p>
            <button type="button" className="link" onClick={() => dialog.current?.close()}>Close</button>
          </div>
        </div>
      </dialog>
    </>
  );
}
