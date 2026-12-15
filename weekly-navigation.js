(() => {
  const heading = document.querySelector(".archive-heading");
  if (!heading || !Array.isArray(SHARED_FOLDERS) || !STATIC_TREES) return;

  const section = document.createElement("section");
  section.className = "weekly-navigation";
  section.id = "weekly-navigation";
  section.setAttribute("aria-labelledby", "weekly-navigation-title");
  section.innerHTML = `
    <div class="weekly-navigation-heading">
      <div>
        <p class="eyebrow">COURSEWORK · WEEK BY WEEK</p>
        <h2 id="weekly-navigation-title">Explore the assignments<span>.</span></h2>
        <p>Choose a week to see its tasks. Select a task to open its work below.</p>
      </div>
      <span class="weekly-navigation-note">WEEK 01 → 14</span>
    </div>
    <div class="weekly-list" aria-label="Weekly assignment list"></div>
  `;
  heading.insertAdjacentElement("afterend", section);

  const list = section.querySelector(".weekly-list");

  function humanize(path) {
    const name = path.split("/").pop().replace(/\.(html?|md)$/i, "");
    if (/^index$/i.test(name)) return "Assignment overview";
    return name.replace(/[_-]+/g, " ").replace(/\b\w/g, letter => letter.toUpperCase());
  }

  function makeTask(label, onOpen, extraClass = "") {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "weekly-task" + (extraClass ? " " + extraClass : "");
    const text = document.createElement("span");
    text.textContent = label;
    const arrow = document.createElement("span");
    arrow.className = "weekly-task-arrow";
    arrow.setAttribute("aria-hidden", "true");
    arrow.textContent = "↗";
    button.append(text, arrow);
    button.addEventListener("click", onOpen);
    return button;
  }

  function openSourceTask(folder, path) {
    return async () => {
      try {
        await loadSharedFolder(folder);
        const entry = state.treeByPath.get(path);
        if (!entry || entry.type !== "blob") {
          setStatus("That task file is not available in the saved folder index.");
          return;
        }
        openFile(entry);
        document.querySelector(".file-workspace")?.scrollIntoView({ behavior: "smooth", block: "start" });
      } catch (error) {
        setStatus("Could not open this task: " + error.message);
      }
    };
  }

  SHARED_FOLDERS.forEach((folder, index) => {
    const entries = STATIC_TREES[folder.label] || [];
    const week = document.createElement("details");
    week.className = "weekly-item";
    const summary = document.createElement("summary");
    summary.className = "weekly-summary";

    const number = document.createElement("span");
    number.className = "weekly-number";
    const match = folder.label.match(/(\d+(?:\.\d+)?)/);
    number.textContent = match ? match[1].padStart(2, "0") : String(index + 1).padStart(2, "0");

    const title = document.createElement("span");
    title.className = "weekly-title";
    title.textContent = folder.label.replace(/^WEEK\s*/i, "Week ");

    const count = document.createElement("span");
    count.className = "weekly-count";

    const tasks = document.createElement("div");
    tasks.className = "weekly-task-grid";

    const laterAssignments = {
      "Week 11.1": {
        title: "React Portfolio Gallery",
        demo: "Week%2011.1/preview-2026.html",
        source: "https://github.com/saimansilwal7-oss/saiman-silwal-202537200/tree/main/Week%2011.1"
      },
      "Week 11.2": {
        title: "Conditional UI & Catalog",
        demo: "live/WEEK%2011.2/index.html",
        source: "https://github.com/saimansilwal7-oss/WEB-PROGRAMMING/tree/main/Week%2011.2"
      },
      "Week 12": {
        title: "Stateful Lists & Shared Counters",
        demo: "live/WEEK%2012.1/index.html",
        source: "https://github.com/saimansilwal7-oss/WEB-PROGRAMMING/tree/main/Week%2012"
      },
      "Week 12.2": {
        title: "Effects & Remote Data",
        demo: "live/WEEK%2012.2/index.html",
        source: "https://github.com/saimansilwal7-oss/WEB-PROGRAMMING/tree/main/Week%2012.2"
      },
      "Week 13.1": {
        title: "Forms & Validation",
        demo: "live/WEEK%2013.1/index.html",
        source: "https://github.com/saimansilwal7-oss/WEB-PROGRAMMING/tree/main/Week%2013.1"
      },
      "Week 13.2": {
        title: "Client-side Routing",
        demo: "live/WEEK%2013.2/index.html",
        source: "https://github.com/saimansilwal7-oss/WEB-PROGRAMMING/tree/main/Week%2013.2"
      },
      "Week 14.1": {
        title: "GitHub API Explorer",
        demo: "live/WEEK%2014.1/index.html",
        source: "https://github.com/saimansilwal7-oss/WEB-PROGRAMMING/tree/main/Week%2014.1"
      },
      "Week 14.2": {
        title: "Node.js & Grade Calculator",
        demo: "live/WEEK%2014.2/index.html",
        source: "https://github.com/saimansilwal7-oss/WEB-PROGRAMMING/tree/main/Week%2014.2"
      }
    };

    function openAssignmentPreview(url, title) {
      const viewer = document.getElementById("assignment-viewer");
      const frame = document.getElementById("assignment-frame");
      const heading = document.getElementById("assignment-viewer-title");
      const description = document.getElementById("assignment-viewer-description");
      const full = document.getElementById("assignment-open-full");
      if (!viewer || !frame || !heading || !description || !full) {
        window.open(url, "_blank", "noopener");
        return;
      }
      heading.textContent = title;
      description.textContent = "This assignment is open inside your personal website. Use Open full demo if you want to view it in a separate tab.";
      full.href = url;
      frame.src = url;
      frame.title = title + " preview";
      viewer.hidden = false;
      viewer.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    if (laterAssignments[folder.label]) {
      const assignment = laterAssignments[folder.label];
      tasks.append(makeTask("Open " + assignment.title, () => {
        openAssignmentPreview(assignment.demo, folder.label + " — " + assignment.title);
      }, "weekly-task-primary"));
      tasks.append(makeTask("View source files on GitHub", () => {
        window.open(assignment.source, "_blank", "noopener");
      }));
    } else if (folder.label === "Week 10.2") {
      tasks.append(makeTask("Open deployed portfolio", () => {
        window.open("https://saimansilwal7-oss.github.io/portfolio/", "_blank", "noopener");
      }, "weekly-task-primary"));
      tasks.append(makeTask("View Week 10.2 source repository", () => {
        window.open("https://github.com/saimansilwal7-oss/portfolio", "_blank", "noopener");
      }));
    } else {
      const taskFiles = entries.filter(entry => {
        if (entry.type !== "blob") return false;
        const path = entry.path;
        return /\.(html?|xhtml)$/i.test(path) || !path.includes(".");
      });
      taskFiles.forEach(entry => {
        tasks.append(makeTask(humanize(entry.path), openSourceTask(folder, entry.path)));
      });
      if (!taskFiles.length) {
        const note = document.createElement("p");
        note.className = "weekly-empty";
        note.textContent = "Task links are being organized for this week.";
        tasks.append(note);
      }
    }

    count.textContent = folder.label === "Week 11.1" ? "1 live task" :
      folder.label === "Week 10.2" ? "1 live task" :
      tasks.querySelectorAll(".weekly-task").length + " tasks";
    const chevron = document.createElement("span");
    chevron.className = "weekly-chevron";
    chevron.setAttribute("aria-hidden", "true");
    summary.append(number, title, count, chevron);
    week.append(summary, tasks);
    list.append(week);
  });
})();