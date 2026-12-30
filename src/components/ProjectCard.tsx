import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import type { Project } from "../data/projects";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <Link className="project-card" to={`/works/${project.slug}`} aria-label={`View ${project.title}`}>
      <div className="project-image">
        <img src={project.image} alt={project.alt} loading="lazy" />
        <span className="project-arrow"><ArrowUpRight size={20} /></span>
      </div>
      <div className="project-meta">
        <div>
          <p>{project.category}</p>
          <h3>{project.title}</h3>
        </div>
        <span>{project.year}</span>
      </div>
    </Link>
  );
}
