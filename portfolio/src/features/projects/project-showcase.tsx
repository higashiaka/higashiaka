import { ProjectArtwork } from "./project-artwork";
import { HorizontalGallery } from "../../components/horizontal-gallery";
import type { Project } from "./projects";
import "./project-showcase.css";

export function ProjectShowcase({ projects }: { projects: readonly Project[] }) {
  return (
    <HorizontalGallery id="projects" title="프로젝트" labels={projects.map(({ name }) => name)}>
      {projects.map((project) => (
        <article className="showcase-card" key={project.slug} data-project={project.slug}>
          <ProjectArtwork slug={project.slug} />
          <div className="showcase-copy">
            <div className="showcase-name">
              <h3>{project.name}</h3>
              {project.role && <p>{project.role}</p>}
            </div>
            <p>{project.description}</p>
            <ul aria-label="기술 스택">
              {project.stack.map((tool) => <li key={tool}>{tool}</li>)}
            </ul>
            <a href={`#project-${project.slug}`} aria-label={`${project.name} 구현 보기`}>
              구현 보기 <span aria-hidden="true">↓</span>
            </a>
          </div>
        </article>
      ))}
    </HorizontalGallery>
  );
}
