"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

const pinnedQuery = "(min-width: 900px) and (min-height: 680px) and (prefers-reduced-motion: no-preference)";
const horizontalSpeed = 1.6;

export function HorizontalGallery({
  id,
  title,
  labels,
  children,
}: {
  id: string;
  title: string;
  labels: readonly string[];
  children: ReactNode;
}) {
  const section = useRef<HTMLElement>(null);
  const rail = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const region = section.current;
    const track = rail.current;
    if (!region || !track) return;

    const media = window.matchMedia(pinnedQuery);
    let frame = 0;

    function update() {
      frame = 0;
      if (!region || !track) return;
      if (media.matches) {
        const distance = track.scrollWidth - track.clientWidth;
        track.scrollLeft = Math.max(0, Math.min(distance, -region.getBoundingClientRect().top * horizontalSpeed));
      }

      const slides = Array.from(track.children) as HTMLElement[];
      const activeIndex = slides.reduce((closest, item, index) => {
        const distance = Math.abs(item.offsetLeft - track.scrollLeft);
        return distance < Math.abs(slides[closest].offsetLeft - track.scrollLeft) ? index : closest;
      }, 0);
      setCurrent(activeIndex);
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    function measure() {
      if (!region || !track) return;
      region.dataset.pinned = String(media.matches);
      region.style.setProperty("--gallery-travel", `${(track.scrollWidth - track.clientWidth) / horizontalSpeed}px`);
      schedule();
    }

    const observer = new ResizeObserver(measure);
    observer.observe(track);
    media.addEventListener("change", measure);
    window.addEventListener("scroll", schedule, { passive: true });
    track.addEventListener("scroll", schedule, { passive: true });
    measure();

    return () => {
      observer.disconnect();
      media.removeEventListener("change", measure);
      window.removeEventListener("scroll", schedule);
      track.removeEventListener("scroll", schedule);
      cancelAnimationFrame(frame);
    };
  }, []);

  function navigate(index: number, behavior: ScrollBehavior = "auto") {
    const region = section.current;
    const track = rail.current;
    const slide = track?.children[index] as HTMLElement | undefined;
    if (!region || !track || !slide) return;

    if (region.dataset.pinned === "true") {
      window.scrollTo({
        top: window.scrollY + region.getBoundingClientRect().top + slide.offsetLeft / horizontalSpeed,
        behavior,
      });
    } else {
      track.scrollTo({ left: slide.offsetLeft, behavior });
    }
  }

  return (
    <section id={id} ref={section} className="project-gallery" aria-labelledby={`${id}-title`}>
      <div className="gallery-shell">
        <div className="gallery-heading">
          <h2 id={`${id}-title`}>{title}</h2>
          <nav className="gallery-index" aria-label="프로젝트 선택">
            {labels.map((label, index) => (
              <button
                type="button"
                key={label}
                aria-current={current === index ? "true" : undefined}
                onClick={() => navigate(index)}
              >
                {label}
              </button>
            ))}
          </nav>
        </div>
        <div
          className="gallery-rail"
          ref={rail}
          onFocus={(event) => {
            const index = Array.from(event.currentTarget.children).findIndex((slide) => slide.contains(event.target));
            if (index >= 0 && index !== current && event.target.matches(":focus-visible")) {
              navigate(index, "instant");
            }
          }}
        >
          {children}
        </div>
      </div>
    </section>
  );
}
