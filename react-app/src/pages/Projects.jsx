
import { useState } from "react";
import "../projects.css";

const projects = [
  {
    title: "Food Ordering Page",
    description: "Browse dishes, add them to a cart and see the total update.",
    image: "/projects/Screenshot from 2026-10-01 17-12-42.png",
    alt: "Food ordering page with a cart",
    label: "HTML CSS js",
    className: "work-food",
  },
  {
    title: "Calculator",
    description: "A working calculator with delete, reset and number buttons.",
    image: "/projects/Screenshot from 2026-10-01 17-13-15.png",
    alt: "Dark calculator",
    label: "HTML CSS js",
    className: "work-calc",
    vertical: true,
  },
  {
    title: "TechBlog Poster",
    description: "A poster for this blog: Share Ideas, Build Knowledge.",
    image: "/projects/Screenshot from 2026-10-01 17-14-38.png",
    alt: "TechBlog poster",
    className: "work-poster",
  },
  {
    title: "Car Rental Cards",
    description: "Three cards for sedans, SUVs and luxury cars, each with a learn more button.",
    image: "/projects/Screenshot from 2026-10-01 17-13-47.png",
    alt: "Car rental cards",
    label: "HTML CSS js",
    className: "work-cars",
  },
  {
    title: "Travel Flyer",
    description: "A flyer for a travel agency, with a clean layout and clear sections.",
    image: "/projects/Screenshot from 2026-10-01 17-14-16.png",
    alt: "Travel agency flyer",
    label: "DESIGN",
    className: "work-travel",
    vertical: true,
  },
];

function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <main className="projects-page">
      <section className="projects-head">
        <h1 className="page-title" data-text="My Projects">
          My Projects
        </h1>
      </section>

      <section className="showcase">
        {projects.map((project) => (
          <figure
            key={project.title}
            className={`work ${project.className}`}
            tabIndex={0}
            role="button"
            aria-label={`Preview ${project.title}`}
            onClick={() => setSelectedProject(project)}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                setSelectedProject(project);
              }
            }}
          >
            {project.vertical && (
              <figcaption className="work-label vertical">
                {project.label}
              </figcaption>
            )}

            <img src={project.image} alt={project.alt} />

            {!project.vertical && project.label && (
              <figcaption className="work-label">
                {project.label}
              </figcaption>
            )}
          </figure>
        ))}
      </section>

      {selectedProject && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Project preview"
          onClick={() => setSelectedProject(null)}
        >
          <button
            type="button"
            className="lightbox-close"
            aria-label="Close preview"
            onClick={() => setSelectedProject(null)}
          >
            ✕
          </button>

          <figure
            className="lightbox-content"
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src={selectedProject.image}
              alt={selectedProject.alt}
            />
            <figcaption>
              <h3>{selectedProject.title}</h3>
              <p>{selectedProject.description}</p>
            </figcaption>
          </figure>
        </div>
      )}
    </main>
  );
}

export default Projects;
