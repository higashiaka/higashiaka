import type { CSSProperties } from "react";
import type { PreviewData } from "./steps";
import "./preview.css";

const levels = [8, 18, 28, 17, 39, 64, 48, 25, 36, 60, 82, 54, 32, 46, 72, 50, 20, 31, 47, 30, 12];

export function OverlayPreview({ preview }: { preview: PreviewData }) {
  return (
    <div className="overlay-preview" data-kind={preview.kind}>
      <div className="preview-topline">
        <span><i /> {preview.label}</span>
        <span>작동 예시</span>
      </div>
      {preview.kind === "audio" && (
        <div className="waveform">
          {levels.map((level, index) => (
            <span key={index} style={{ "--level": `${level}%` } as CSSProperties} />
          ))}
        </div>
      )}
      {preview.kind === "translation" && (
        <div className="transcript">
          <div><span>EN</span><p lang="en">{preview.source}</p></div>
          <div><span>KO</span><p>{preview.translation}</p></div>
        </div>
      )}
      {preview.kind === "captions" && (
        <div className="broadcast">
          <div className="broadcast-landscape" />
          <div className="broadcast-caption">{preview.translation}</div>
        </div>
      )}
    </div>
  );
}
