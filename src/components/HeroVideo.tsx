"use client";

import { useEffect, useRef } from "react";

export default function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const startVideo = () => {
      const video = videoRef.current;
      if (!video || video.src) return;
      video.src = "/hero-video-complete.mp4";
      video.load();
      void video.play().catch(() => {
        // The poster remains visible if the browser blocks autoplay.
      });
    };

    if ("requestIdleCallback" in window) {
      const idleId = window.requestIdleCallback(startVideo, { timeout: 1500 });
      return () => window.cancelIdleCallback(idleId);
    }

    const timeoutId = setTimeout(startVideo, 300);
    return () => clearTimeout(timeoutId);
  }, []);

  return (
    <video
      ref={videoRef}
      className="w-full h-[420px] lg:h-[480px] object-cover"
      poster="/hero-video-poster.webp"
      preload="none"
      loop
      muted
      playsInline
      aria-label="Xuanpin production facility video"
    />
  );
}
