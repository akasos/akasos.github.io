import { useState, type MouseEvent } from "react";
import { asset, projectRows, type Project } from "../data";

function ProjectCard({ project }: { project: Project }) {
  const img = <img src={asset(project.img)} className="project-photo" alt={project.alt} />;
  return (
    <div className="project">
      <div className="project-name"><span>{project.name}</span></div>
      {project.href ? (
        <a className="project-link" href={project.href} target="_blank" rel="noreferrer">
          {img}
        </a>
      ) : (
        img
      )}
    </div>
  );
}

export default function Portfolio() {
  const [visibleRows, setVisibleRows] = useState(1);
  const allShown = visibleRows >= projectRows.length;

  const loadMore = (e: MouseEvent) => {
    e.preventDefault();
    setVisibleRows((n) => Math.min(n + 1, projectRows.length));
  };

  return (
    <section className="portfolio-container" id="portfolio">
      <div className="portfolio-header"><h2>Portfolio</h2></div>
      <div className="project-header"><span>Projects</span></div>

      <div className="project-container">
        {projectRows.map((row, i) => (
          <div
            className="project-row-wrapper"
            key={i}
            style={i < visibleRows ? { display: "block" } : undefined}
          >
            <div className="project-row">
              {row.map((p, j) => (
                <ProjectCard project={p} key={j} />
              ))}
            </div>
          </div>
        ))}
      </div>

      {!allShown && (
        <div className="load-projects-container">
          <a href="#" className="load-projects-wrapper" onClick={loadMore}>
            <i className="fa fa-arrow-down down-arrow" aria-hidden="true"></i>
            <span className="load-prjects-text">Load More</span>
          </a>
        </div>
      )}
    </section>
  );
}
