import { useState } from "react";
import { SECTION } from "../content/navigation";
import { useContent } from "../hooks/useContent";
import { useReveal } from "../hooks/useReveal";
import type { ContentProject } from "../lib/content";
import { PLATE_SIZES, WIDE_SIZES } from "../lib/images";

/** Sentinel for "no category selected", so the filter state stays one string. */
const ALL = "Tout";

interface ProjectCardProps {
  project: ContentProject;
  /** Renders the card in the two-up "à la une" pair instead of the grid. */
  wide: boolean;
}

/**
 * One reference. The photograph is `alt=""` on purpose: it illustrates the
 * record next to it rather than carrying information of its own, and the title,
 * the category, the client and the location are all in the text.
 *
 * `sizes` is inert on a photograph from the bundle (it ships without a
 * `srcSet`); on a CMS photograph it is what tells the browser which of the
 * three CDN widths this frame needs.
 */
function ProjectCard({ project, wide }: ProjectCardProps) {
  return (
    <article
      className={wide ? "project-card project-card--wide" : "project-card"}
    >
      <div className="project-media">
        <img
          src={project.image.src}
          srcSet={project.image.srcSet}
          sizes={wide ? WIDE_SIZES : PLATE_SIZES}
          alt={project.image.alt}
          loading="lazy"
          decoding="async"
        />
        <span className="project-year">{project.year}</span>
      </div>

      <div className="project-body">
        <span className="project-category">{project.category}</span>
        <h3>{project.title}</h3>
        <p>{project.summary}</p>
        <ul className="project-meta">
          <li>
            <span>Client</span>
            {project.client}
          </li>
          <li>
            <span>Lieu</span>
            {project.location}
          </li>
        </ul>
      </div>

      {project.figures !== undefined && (
        <ul className="project-figures">
          {project.figures.map((figure) => (
            <li key={figure.label}>
              <strong>{figure.value}</strong>
              <span>{figure.label}</span>
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}

/**
 * References: the two headline projects, then the filterable rest.
 *
 * The "à la une" pair is deliberately not filtered - it answers "what does the
 * work look like?" at a glance, and the chips below it narrow the remaining
 * six. The category list is derived from the same projects the grid draws
 * (`categoriesOf`), so a chip can never point at an empty grid, whether the
 * content comes from the Studio or from the bundle.
 */
function Projects() {
  const { ref, revealed } = useReveal<HTMLElement>();
  const { projects, categories } = useContent();
  const [activeCategory, setActiveCategory] = useState(ALL);

  const featured = projects.filter((project) => project.featured === true);
  const grid =
    activeCategory === ALL
      ? projects.filter((project) => project.featured !== true)
      : projects.filter((project) => project.category === activeCategory);

  return (
    <section
      id={SECTION.realisations}
      className="projects reveal"
      ref={ref}
      data-revealed={revealed}
    >
      <div className="inner-container">
        <div className="section-head">
          <span>Réalisations</span>
          <h2>Des projets qui tiennent debout</h2>
        </div>

        <div className="projects-featured reveal-stagger">
          {featured.map((project) => (
            <ProjectCard key={project.slug} project={project} wide />
          ))}
        </div>

        <div
          className="projects-filter"
          role="group"
          aria-label="Filtrer les réalisations"
        >
          {[ALL, ...categories].map((category) => (
            <button
              key={category}
              type="button"
              className={
                category === activeCategory ? "filter-chip active" : "filter-chip"
              }
              aria-pressed={category === activeCategory}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {/* `key` on the grid restarts the stagger when the filter changes, so
            the new set slides in instead of swapping silently. */}
        <div className="projects-grid reveal-stagger" key={activeCategory}>
          {grid.map((project) => (
            <ProjectCard key={project.slug} project={project} wide={false} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
