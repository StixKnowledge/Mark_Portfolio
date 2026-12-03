const projectGrid = document.querySelector("#project-grid");
const filterButtons = document.querySelectorAll(".filter-button");
const caseModal = document.querySelector("#case-modal");
const modalContent = document.querySelector("#modal-content");
const modalCategory = document.querySelector("#modal-category");
const modalClose = document.querySelector(".modal-close");
const copyEmailButton = document.querySelector("#copy-email");
const copyStatus = document.querySelector("#copy-status");
let lastFocusedElement = null;

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

function renderProjects(category = "All") {
  const visibleProjects = category === "All"
    ? projectsData
    : projectsData.filter((project) => project.category === category);

  projectGrid.innerHTML = visibleProjects.map((project) => {
    const imageMarkup = project.media.image
      ? `<img class="project-image" src="${escapeHtml(project.media.image)}" alt="${escapeHtml(project.media.alt)}">`
      : "";

    return `
    <article class="project-card" data-project-id="${escapeHtml(project.id)}" tabindex="0" aria-label="Open ${escapeHtml(project.title)} case study">
      <div class="project-art" style="--art-bg:${escapeHtml(project.media.background)};--art-color:${escapeHtml(project.media.color)}" aria-label="${escapeHtml(project.media.label)} abstract project artwork">
        ${imageMarkup}
        <span class="art-glyph" aria-hidden="true">${escapeHtml(project.media.glyph)}</span>
        <span class="art-label">${escapeHtml(project.media.label)}</span>
      </div>
      <div class="project-info">
        <div class="project-meta"><span class="project-category">${escapeHtml(project.category)}</span><span>${escapeHtml(project.role.split("·")[0].trim())}</span></div>
        <h3>${escapeHtml(project.title)}</h3>
        <p class="project-summary">${escapeHtml(project.summary)}</p>
        <div class="project-bottom">
          <div class="stack-list">${project.stack.map((item) => `<span class="stack-tag">${escapeHtml(item)}</span>`).join('<span class="stack-tag">·</span>')}</div>
          <button class="case-link" type="button" data-project-id="${escapeHtml(project.id)}" aria-label="Read the ${escapeHtml(project.title)} case study">Case study<span aria-hidden="true">↗</span></button>
        </div>
      </div>
    </article>
  `;
  }).join("");

  projectGrid.querySelectorAll(".project-image").forEach((image) => {
    image.addEventListener("error", () => image.remove(), { once: true });
  });
}

function renderFilterCounts() {
  document.querySelectorAll("[data-count]").forEach((count) => {
    const category = count.dataset.count;
    const total = category === "All"
      ? projectsData.length
      : projectsData.filter((project) => project.category === category).length;
    count.textContent = String(total).padStart(2, "0");
  });
}

function openCaseStudy(project) {
  lastFocusedElement = document.activeElement;
  modalCategory.textContent = `${project.category} / CASE STUDY`;
  modalContent.innerHTML = `
    <h2 id="modal-title">${escapeHtml(project.title)}<span class="accent">.</span></h2>
    <p class="modal-role">${escapeHtml(project.role)} · ${project.stack.map(escapeHtml).join(" / ")}</p>
    <p class="modal-lead">${escapeHtml(project.summary)}</p>
    <div class="case-details">
      <section><h3>The challenge</h3><p>${escapeHtml(project.problem)}</p></section>
      <section><h3>What I built</h3><p>${escapeHtml(project.solution)}</p></section>
      <section><h3>Systems &amp; mechanics</h3><ul class="mechanics-list">${project.mechanics.map((mechanic) => `<li>${escapeHtml(mechanic)}</li>`).join("")}</ul></section>
    </div>
    <div class="modal-links">
      <a href="${escapeHtml(project.itchUrl)}" target="_blank" rel="noreferrer">Play / project page ↗</a>
      ${project.category === "System & Gameplay" ? "" : `<a href="${escapeHtml(project.githubUrl)}" target="_blank" rel="noreferrer">Source / GitHub ↗</a>`}
    </div>
  `;
  caseModal.showModal();
  modalClose.focus();
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((filterButton) => {
      const isActive = filterButton === button;
      filterButton.classList.toggle("is-active", isActive);
      filterButton.setAttribute("aria-pressed", String(isActive));
    });
    renderProjects(button.dataset.filter);
  });
});

projectGrid.addEventListener("click", (event) => {
  const card = event.target.closest(".project-card");
  if (!card || event.target.closest("a, button")) return;
  const project = projectsData.find((item) => item.id === card.dataset.projectId);
  if (project) openCaseStudy(project);
});

projectGrid.addEventListener("keydown", (event) => {
  const card = event.target.closest(".project-card");
  if (!card || event.target !== card || !["Enter", " "].includes(event.key)) return;
  event.preventDefault();
  const project = projectsData.find((item) => item.id === card.dataset.projectId);
  if (project) openCaseStudy(project);
});

modalClose.addEventListener("click", () => caseModal.close());
caseModal.addEventListener("click", (event) => {
  if (event.target === caseModal) caseModal.close();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && caseModal.open) caseModal.close();
});
caseModal.addEventListener("close", () => {
  if (lastFocusedElement instanceof HTMLElement) lastFocusedElement.focus();
});

copyEmailButton.addEventListener("click", async () => {
  const email = copyEmailButton.dataset.email;
  try {
    await navigator.clipboard.writeText(email);
    copyStatus.textContent = "Email copied to clipboard.";
  } catch (error) {
    copyStatus.textContent = "Copy unavailable. Please use the email link.";
    console.error("Could not copy the contact email.", error);
  }
});

document.querySelector("#current-year").textContent = String(new Date().getFullYear());
renderFilterCounts();
renderProjects();
