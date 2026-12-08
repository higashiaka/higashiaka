import type { CSSProperties } from "react";
import { GameplayVideo } from "./gameplay-video";
import { planetClips } from "./planet-clips";
import "./project-showcase.css";

const waveform = [12, 18, 35, 48, 29, 16, 32, 62, 84, 55, 37, 52, 70, 33, 22, 45, 29, 16, 11];
const candles = [20, 30, 24, 43, 36, 49, 59, 46, 57, 70, 61, 82];

export function ProjectArtwork({ slug }: { slug: string }) {
  if (slug === "planet") {
    return (
      <div className="showcase-art planet-art">
        <GameplayVideo src={planetClips.ember.src} poster={planetClips.ember.poster} />
        <span className="planet-art-caption">Ember 실제 플레이</span>
      </div>
    );
  }

  if (slug === "overlay-trans") {
    return (
      <div className="showcase-art audio-art" aria-hidden="true">
        <div className="audio-visual">
          {waveform.map((level, index) => (
            <span key={index} style={{ "--level": `${level}%` } as CSSProperties} />
          ))}
        </div>
        <div className="demo-caption">드디어 해가 뜨고 있어요.</div>
      </div>
    );
  }

  if (slug === "spotchzxk") {
    return (
      <div className="showcase-art market-art" aria-hidden="true">
        <div className="market-chart">
          {candles.map((level, index) => (
            <span key={index} data-down={index > 0 && level < candles[index - 1]} style={{ "--level": `${level}%` } as CSSProperties} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="showcase-art api-art" aria-hidden="true">
      <div className="api-window">
        <div><i /><i /><i /></div>
        <code><b>POST</b> /api/reminders</code>
        <code><b>GET</b> /api/monitored-apps</code>
        <code><b>WS</b> reminder.updated</code>
      </div>
    </div>
  );
}
