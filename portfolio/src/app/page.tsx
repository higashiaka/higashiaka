import Image from "next/image";
import { ProjectShowcase } from "../features/projects/project-showcase";
import { ProjectChapters } from "../features/projects/project-chapters";
import { projects } from "../features/projects/projects";
import "./home.css";

export const dynamic = "force-dynamic";

export default function HomePage() {
  return (
    <div className="portfolio-home">
      <section className="home-hero" aria-labelledby="profile-title">
        <div className="home-hero-art" aria-hidden="true">
          <Image src="/media/portfolio-ribbon.webp" alt="" fill priority sizes="100vw" />
        </div>
        <div className="home-hero-inner">
          <p className="home-role">풀스택 개발자</p>
          <h1 id="profile-title">Higashiaka<span>도얏</span></h1>
          <p className="home-summary">
            실시간 서비스와 온디바이스 AI를 만듭니다.
            <br />웹 화면부터 백엔드, 데이터베이스, 배포까지 다룹니다.
          </p>
          <a className="home-jump" href="#projects">프로젝트 탐색 <span aria-hidden="true">↓</span></a>
        </div>
      </section>
      <ProjectShowcase projects={projects} />
      <ProjectChapters projects={projects} />
    </div>
  );
}
