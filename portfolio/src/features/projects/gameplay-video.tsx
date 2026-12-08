"use client";

import { useEffect, useRef } from "react";

export function GameplayVideo({ src, poster }: { src: string; poster: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;

    const layer = video.closest<HTMLElement>(".preview-layer");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;

    function sync() {
      if (!video) return;
      const active = !layer || layer.dataset.active === "true";
      if (visible && active && !reducedMotion.matches && !document.hidden) {
        if (video.paused) void video.play().catch(() => {});
      } else {
        video.pause();
      }
    }

    video.muted = true;
    const viewport = new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= 0.5;
      sync();
    }, { threshold: 0.5 });
    viewport.observe(video);

    const activity = new MutationObserver(sync);
    if (layer) activity.observe(layer, { attributes: true, attributeFilter: ["data-active"] });
    reducedMotion.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      video.pause();
      viewport.disconnect();
      activity.disconnect();
      reducedMotion.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  return <video ref={ref} className="gameplay-video" src={src} poster={poster} preload="none" muted loop playsInline />;
}
