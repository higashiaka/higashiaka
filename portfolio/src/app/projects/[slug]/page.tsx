import { notFound, redirect } from "next/navigation";
import { projects } from "../../../features/projects/projects";

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!projects.some((project) => project.slug === slug)) notFound();
  redirect(`/#project-${slug}`);
}
