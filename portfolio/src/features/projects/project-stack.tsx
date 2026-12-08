import type { Project } from "./projects";
import "./project-detail.css";

export function ProjectStack({ stack }: { stack: Project["stack"] }) {
  return (
    <ul className="project-stack" aria-label="기술 스택">
      {stack.map((tool) => <li key={tool}>{tool}</li>)}
    </ul>
  );
}
