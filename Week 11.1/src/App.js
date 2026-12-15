import React, { useMemo, useState } from "react";
import FilterBar from "./components/FilterBar";
import ProjectList from "./components/ProjectList";
import projects from "./data/projects";

const assignmentTasks = [
  {
    title: "Build a reusable ProjectCard component",
    detail: "Each card receives project data through props and displays its title, description, technology stack, GitHub link, and live-demo link."
  },
  {
    title: "Render a ProjectList with at least three projects",
    detail: "ProjectList maps over the projects array and renders one ProjectCard for every project."
  },
  {
    title: "Create a technology FilterBar",
    detail: "The ALL, REACT, NODE, and CSS controls filter the gallery. The selected filter is stored in App state and passed to FilterBar through props."
  },
  {
    title: "Use keys and conditional rendering",
    detail: "Project IDs provide stable React keys. ProjectList displays a helpful empty-state message when no projects match the selected filter."
  }
];

function App() {
  const [activeFilter, setActiveFilter] = useState("ALL");

  const filteredProjects = useMemo(() => {
    if (activeFilter === "ALL") return projects;
    return projects.filter((project) =>
      project.category.includes(activeFilter) ||
      project.techStack.some((technology) =>
        technology.toUpperCase() === activeFilter
      )
    );
  }, [activeFilter]);

  return (
    <main className="page-shell">
      <header className="hero">
        <div className="hero-topline">
          <span className="eyebrow">WEB PROGRAMMING / WEEK 11.1</span>
          <span className="student-id">STUDENT · 202537200</span>
        </div>
        <p className="hero-kicker">WEEKLY REQUIRED TASKS · REACT COMPONENTS</p>
        <h1>My Project<br /><span>Gallery.</span></h1>
        <p className="hero-description">
          I'm Saiman Silwal. This Week 11.1 assignment practises reusable React components, props, rendering lists, stable keys, state, technology filters, and conditional rendering. The working gallery below demonstrates these requirements.
        </p>
        <a className="hero-link" href="https://github.com/saimansilwal7-oss/saiman-silwal-202537200/tree/main/Week%2011.1" target="_blank" rel="noreferrer">
          Open Week 11.1 source files <span aria-hidden="true">↗</span>
        </a>
      </header>

      <section className="assignment-brief" aria-labelledby="required-tasks-title">
        <div className="section-heading">
          <div>
            <span className="eyebrow">ASSIGNMENT CHECKLIST</span>
            <h2 id="required-tasks-title">Week 11.1 required tasks<span>.</span></h2>
          </div>
          <p>These are the actual weekly requirements implemented in this project.</p>
        </div>
        <ol className="task-list">
          {assignmentTasks.map((task, index) => (
            <li className="task-item" key={task.title}>
              <span className="task-number">{String(index + 1).padStart(2, "0")}</span>
              <div><h3>{task.title}</h3><p>{task.detail}</p></div>
              <span className="task-status">IMPLEMENTED</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="gallery-section" aria-labelledby="gallery-title">
        <div className="section-heading">
          <div>
            <span className="eyebrow">INTERACTIVE WORKING DEMO</span>
            <h2 id="gallery-title">Projects <span>({filteredProjects.length})</span></h2>
          </div>
          <p>Choose a technology to filter the gallery.</p>
        </div>

        <FilterBar activeFilter={activeFilter} onFilterChange={setActiveFilter} />
        <ProjectList projects={filteredProjects} />
      </section>

      <footer className="page-footer">
        <span>SAIMAN SILWAL · 202537200</span>
        <span>Week 11.1 · Built with React</span>
      </footer>
    </main>
  );
}

export default App;