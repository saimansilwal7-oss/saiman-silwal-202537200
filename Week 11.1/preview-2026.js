// GitHub Pages preview for Week 11.1.
// The coursework source remains in src/; this lightweight entry point renders
// the same React components without requiring a build server or Babel at runtime.
const h = React.createElement;

const projects = [
  {
    id: 1,
    title: "Personal Portfolio Website",
    description: "My personal website with an introduction, skills, coursework, and contact information.",
    techStack: ["HTML", "CSS", "JavaScript"],
    categories: ["CSS"],
    githubUrl: "https://github.com/saimansilwal7-oss/portfolio",
    demoUrl: "https://saimansilwal7-oss.github.io/portfolio/"
  },
  {
    id: 2,
    title: "Web Programming Assignment Archive",
    description: "A collection of my weekly Web Programming homework, practice tasks, and project links.",
    techStack: ["HTML", "CSS", "JavaScript"],
    categories: ["CSS"],
    githubUrl: "https://github.com/saimansilwal7-oss/WEB-PROGRAMMING",
    demoUrl: "https://saimansilwal7-oss.github.io/saiman-silwal-202537200/"
  },
  {
    id: 3,
    title: "Cloud-Based Assignment System",
    description: "A course project concept for student assignment submission and teacher grading.",
    techStack: ["Node.js", "Cloud", "JavaScript"],
    categories: ["NODE"],
    githubUrl: "https://github.com/saimansilwal7-oss/saiman-silwal-202537200",
    demoUrl: null
  },
  {
    id: 4,
    title: "React Portfolio Gallery",
    description: "This Week 11.1 gallery demonstrates reusable React components, props, and technology filters.",
    techStack: ["React", "JavaScript", "CSS"],
    categories: ["REACT", "CSS"],
    githubUrl: "https://github.com/saimansilwal7-oss/saiman-silwal-202537200/tree/main/Week%2011.1",
    demoUrl: "https://saimansilwal7-oss.github.io/saiman-silwal-202537200/Week%2011.1/preview-2026.html"
  }
];

const requiredTasks = [
  ["Build a reusable ProjectCard component", "Each card receives project data through props and displays its title, description, technology stack, GitHub link, and live-demo link."],
  ["Render a ProjectList with at least three projects", "ProjectList maps over the projects array and renders one ProjectCard for every project."],
  ["Create a technology FilterBar", "The ALL, REACT, NODE, and CSS controls filter the gallery. The selected filter is stored in App state."],
  ["Use keys and conditional rendering", "Project IDs provide stable React keys. An empty-state message appears when no projects match."]
];

function FilterBar({ activeFilter, onFilterChange }) {
  return h("div", { className: "filter-bar", role: "group", "aria-label": "Filter projects by technology" },
    ["ALL", "REACT", "NODE", "CSS"].map(filter =>
      h("button", {
        key: filter,
        type: "button",
        className: activeFilter === filter ? "filter-button active" : "filter-button",
        "aria-pressed": activeFilter === filter,
        onClick: () => onFilterChange(filter)
      }, filter)
    )
  );
}

function ProjectCard({ project }) {
  return h("article", { className: "project-card" },
    h("div", { className: "project-card-top" },
      h("span", { className: "project-number" }, "PROJECT / " + String(project.id).padStart(2, "0")),
      h("span", { className: "project-mark", "aria-hidden": "true" }, "↗")
    ),
    h("h3", null, project.title),
    h("p", { className: "project-description" }, project.description),
    h("div", { className: "tech-stack", "aria-label": "Technology stack" },
      project.techStack.map(technology => h("span", { className: "tech-tag", key: technology }, technology))
    ),
    h("div", { className: "project-links" },
      h("a", { href: project.githubUrl, target: "_blank", rel: "noreferrer" }, "GitHub ↗"),
      project.demoUrl
        ? h("a", { className: "demo-link", href: project.demoUrl, target: "_blank", rel: "noreferrer" }, "Live demo ↗")
        : h("span", { className: "project-status" }, "Still working on it")
    )
  );
}

function ProjectList({ projects: visibleProjects }) {
  if (visibleProjects.length === 0) {
    return h("p", { className: "empty-state" }, "No projects match this technology yet.");
  }
  return h("div", { className: "project-grid" },
    visibleProjects.map(project => h(ProjectCard, { key: project.id, project }))
  );
}

function App() {
  const [activeFilter, setActiveFilter] = React.useState("ALL");
  const filteredProjects = activeFilter === "ALL"
    ? projects
    : projects.filter(project =>
        project.categories.includes(activeFilter) ||
        project.techStack.some(technology => technology.toUpperCase() === activeFilter)
      );

  return h("main", { className: "page-shell" },
    h("header", { className: "hero" },
      h("div", { className: "hero-topline" },
        h("span", { className: "eyebrow" }, "WEB PROGRAMMING / WEEK 11.1"),
        h("span", { className: "student-id" }, "STUDENT · 202537200")
      ),
      h("p", { className: "hero-kicker" }, "WEEKLY REQUIRED TASKS · REACT COMPONENTS"),
      h("h1", null, "My Project", h("br"), h("span", null, "Gallery.")),
      h("p", { className: "hero-description" }, "I'm Saiman Silwal. This Week 11.1 assignment practises reusable React components, props, rendering lists, stable keys, state, technology filters, and conditional rendering. The working gallery below demonstrates these requirements."),
      h("a", { className: "hero-link", href: "https://github.com/saimansilwal7-oss/saiman-silwal-202537200/tree/main/Week%2011.1", target: "_blank", rel: "noreferrer" }, "Open Week 11.1 source files ↗")
    ),
    h("section", { className: "assignment-brief", "aria-labelledby": "required-tasks-title" },
      h("div", { className: "section-heading" },
        h("div", null, h("span", { className: "eyebrow" }, "ASSIGNMENT CHECKLIST"), h("h2", { id: "required-tasks-title" }, "Week 11.1 required tasks.")),
        h("p", null, "These are the weekly requirements implemented in this project.")
      ),
      h("ol", { className: "task-list" },
        requiredTasks.map((task, index) => h("li", { className: "task-item", key: task[0] },
          h("span", { className: "task-number" }, String(index + 1).padStart(2, "0")),
          h("div", null, h("h3", null, task[0]), h("p", null, task[1])),
          h("span", { className: "task-status" }, "IMPLEMENTED")
        ))
      )
    ),
    h("section", { className: "gallery-section", "aria-labelledby": "gallery-title" },
      h("div", { className: "section-heading" },
        h("div", null, h("span", { className: "eyebrow" }, "INTERACTIVE WORKING DEMO"), h("h2", { id: "gallery-title" }, "Projects ", h("span", null, "(" + filteredProjects.length + ")"))),
        h("p", null, "Choose a technology to filter the gallery.")
      ),
      h(FilterBar, { activeFilter, onFilterChange: setActiveFilter }),
      h(ProjectList, { projects: filteredProjects })
    ),
    h("footer", { className: "page-footer" },
      h("span", null, "SAIMAN SILWAL · 202537200"),
      h("span", null, "Week 11.1 · Built with React")
    )
  );
}

try {
  const root = ReactDOM.createRoot(document.getElementById("root"));
  root.render(h(React.StrictMode, null, h(App)));
} catch (error) {
  document.getElementById("root").textContent = "Week 11.1 could not start: " + error.message;
  console.error(error);
}
