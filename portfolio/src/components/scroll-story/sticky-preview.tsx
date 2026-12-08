"use client";

import { useEffect, useRef, type ReactNode } from "react";

function clampProgress(value: number) {
  return Math.max(0, Math.min(1, value));
}

export function StickyPreview({
  stepIds,
  children,
}: {
  stepIds: string[];
  children: ReactNode[];
}) {
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = container.current;
    if (!stage) return;

    const steps = stepIds.map((id) => document.getElementById(id));
    const layers = Array.from(stage.querySelectorAll<HTMLElement>(".preview-layer"));
    const markers = Array.from(stage.querySelectorAll<HTMLElement>(".step-progress > span"));
    let frame = 0;

    function update() {
      frame = 0;
      if (!stage?.offsetWidth) return;
      const stageBounds = stage.getBoundingClientRect();
      if (stageBounds.bottom < 0 || stageBounds.top > window.innerHeight) return;

      const readingLine = window.innerHeight * 0.62;
      const progress = steps.map((step) => {
        const bounds = step?.getBoundingClientRect();
        return bounds ? clampProgress((readingLine - bounds.top) / bounds.height) : 0;
      });

      layers.forEach((layer, index) => {
        const entrance = index === 0 ? 1 : clampProgress(progress[index] / 0.36);
        const exit = clampProgress((progress[index + 1] ?? 0) / 0.36);
        const visibility = entrance * (1 - exit);
        layer.style.setProperty("--scene-progress", String(clampProgress(progress[index] / 0.72)));
        layer.style.setProperty("--scene-opacity", String(visibility));
        layer.style.setProperty("--scene-shift", `${(1 - entrance) * 58 - exit * 42}%`);
        layer.style.setProperty("--scene-scale", String(1 - (1 - entrance) * 0.12 + exit * 0.08));
        const active = String(entrance >= 0.5 && exit < 0.5);
        if (layer.dataset.active !== active) layer.dataset.active = active;
        markers[index]?.style.setProperty("--step-fill", String(progress[index]));
      });
    }

    function scheduleUpdate() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    update();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, [stepIds]);

  return (
    <div ref={container} className="sticky-preview" aria-hidden="true">
      <div className="preview-stack">
        {children.map((child, index) => (
          <div className="preview-layer" data-active={index === 0} key={stepIds[index]}>
            {child}
          </div>
        ))}
      </div>
      <div className="step-progress">
        {stepIds.map((id) => <span key={id} />)}
      </div>
    </div>
  );
}
