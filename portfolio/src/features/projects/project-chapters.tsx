import { ScrollStory } from "../../components/scroll-story/scroll-story";
import { OverlayPreview } from "../overlay-trans/preview";
import { overlaySteps } from "../overlay-trans/steps";
import { ProjectStack } from "./project-stack";
import { GameplayVideo } from "./gameplay-video";
import type { Project, ProjectScene } from "./projects";

function SceneVisual({ scene }: { scene: ProjectScene }) {
  if (scene.video) {
    return (
      <figure className="scene-gameplay">
        <GameplayVideo src={scene.video.src} poster={scene.video.poster} />
        <figcaption>{scene.video.caption}</figcaption>
      </figure>
    );
  }

  return (
    <div className="scene-visual">
      <div className="scene-flow">
        {scene.diagram.map((label, index) => (
          <div className="scene-node" key={label} data-order={index}>{label}</div>
        ))}
      </div>
    </div>
  );
}

export function ProjectChapters({ projects }: { projects: readonly Project[] }) {
  return (
    <div className="project-chapters">
      {projects.map((project) => {
        const anchor = `project-${project.slug}`;
        const isOverlay = project.slug === "overlay-trans";
        const steps = isOverlay
          ? overlaySteps.map((step) => ({
              ...step,
              preview: <OverlayPreview preview={step.preview} />,
            }))
          : (project.scenes ?? []).map((scene) => ({
              ...scene,
              preview: <SceneVisual scene={scene} />,
              mediaLink: scene.video && { href: scene.video.src, label: `${scene.video.caption} 영상 열기` },
            }));

        return (
          <section id={anchor} className="project-chapter" key={anchor} aria-labelledby={`${anchor}-title`}>
            <header className="chapter-intro">
              <div className="chapter-title">
                <h2 id={`${anchor}-title`}>{project.name}</h2>
                {project.role && <span>{project.role}</span>}
              </div>
              <p>{project.detail}</p>
              {project.metrics && (
                <dl className="chapter-metric">
                  {project.metrics.map((metric) => (
                    <div key={metric.label}>
                      <dt>{metric.label}</dt>
                      <dd>{metric.value} <small>{metric.context}</small></dd>
                    </div>
                  ))}
                </dl>
              )}
              <ProjectStack stack={project.stack} />
              <div className="chapter-links">
                {project.liveUrl && <a href={project.liveUrl}>플레이하기 ↗</a>}
                <a href={project.url}>저장소 보기 ↗</a>
              </div>
            </header>
            <ScrollStory id={`${anchor}-steps`} title={isOverlay ? "방송에서 자막까지" : "구현 살펴보기"} steps={steps} />
          </section>
        );
      })}
    </div>
  );
}
