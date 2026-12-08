import type { ReactNode } from "react";
import { StickyPreview } from "./sticky-preview";
import "./scroll-story.css";

type StoryStep = {
  id: string;
  title: string;
  description: string;
  technicalNotes?: readonly string[];
  mediaLink?: { href: string; label: string };
  preview: ReactNode;
};

export function ScrollStory({
  id,
  title,
  steps,
}: {
  id: string;
  title: string;
  steps: readonly StoryStep[];
}) {
  return (
    <section id={id} className="story" aria-labelledby={`${id}-title`}>
      <h3 id={`${id}-title`}>{title}</h3>
      <div className="story-grid">
        <div className="story-copy">
          {steps.map((step, index) => (
            <article
              key={step.id}
              id={`${id}-${step.id}`}
              className="story-step"
            >
              <span className="step-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <h4>{step.title}</h4>
              <p>{step.description}</p>
              {step.technicalNotes && (
                <ul className="step-notes">
                  {step.technicalNotes.map((note) => <li key={note}>{note}</li>)}
                </ul>
              )}
              {step.mediaLink && <a className="step-media-link" href={step.mediaLink.href}>{step.mediaLink.label} ↗</a>}
              <div className="inline-preview" aria-hidden="true">{step.preview}</div>
            </article>
          ))}
        </div>
        <StickyPreview stepIds={steps.map((step) => `${id}-${step.id}`)}>
          {steps.map((step) => step.preview)}
        </StickyPreview>
      </div>
    </section>
  );
}
