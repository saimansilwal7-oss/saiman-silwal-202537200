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

    if (folder.label === "Week 11.1") {
      tasks.append(makeTask("Open React Portfolio Gallery", () => {
        window.location.href = "Week%2011.1/preview-2026.html";
      }, "weekly-task-primary"));
      tasks.append(makeTask("Browse Week 11.1 source files on GitHub", () => {
        window.open("https://github.com/saimansilwal7-oss/saiman-silwal-202537200/tree/main/Week%2011.1", "_blank", "noopener");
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