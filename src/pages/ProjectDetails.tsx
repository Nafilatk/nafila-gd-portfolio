import { ArrowLeft } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import ProjectCard from "../components/ProjectCard";
import { projects } from "../data/projects";

export default function ProjectDetails() {
  const { slug } = useParams();
  const project = projects.find((item) => item.slug === slug);
  if (!project) return <main className="page-shell not-found"><p className="eyebrow">404</p><h1>Project not found.</h1><Link className="text-link" to="/#hero"><ArrowLeft size={16} /> Back to portfolio</Link></main>;
  const related = projects.filter((item) => item.category === project.category && item.slug !== project.slug).concat(projects.filter((item) => item.category !== project.category && item.slug !== project.slug)).slice(0, 2);
  return (
    <main className="page-shell project-detail">
      <Link className="text-link back-link" to="/#hero"><ArrowLeft size={16} /> Back to portfolio</Link>
      <header className="project-header">
        <p className="eyebrow">{project.category} / {project.year}</p>
        <h1>{project.title}</h1>
      </header>
      <img className="detail-image" src={project.image} alt={project.alt} />
      <div className="detail-grid">
        <article><p className="eyebrow">Overview</p><p>{project.overview}</p></article>
        <article><p className="eyebrow">Objectives</p><ul>{project.objectives.map((item) => <li key={item}>{item}</li>)}</ul></article>
        <article><p className="eyebrow">Concept</p><p>{project.concept}</p></article>
        <article><p className="eyebrow">Process</p><ol>{project.process.map((item) => <li key={item}>{item}</li>)}</ol></article>
      </div>
      <section className="final-design"><p className="eyebrow">Final design / mockup</p><div><img src={project.image} alt={`Mockup placeholder for ${project.title}`} /><span>Mockup placeholder</span></div></section>
      <section className="outcome"><p className="eyebrow">Outcome</p><p>{project.outcome}</p></section>
      <section className="related">
        <div className="section-heading"><p className="eyebrow">Related projects</p></div>
        <div className="project-grid">{related.map((item) => <ProjectCard key={item.slug} project={item} />)}</div>
      </section>
    </main>
  );
}
