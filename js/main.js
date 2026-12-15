import { projects } from "./projects.js";
import { setupHero } from "./hero.js";

const gallery = document.querySelector("#gallery");
const detail = document.querySelector("#detail");
const filters = document.querySelectorAll("[data-filter]");
let lastWork;

function element(tag, text, className) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function createVisual(project) {
  const visual = element("span", null, "visual");
  if (project.image) {
    const image = new Image();
    image.alt = project.title;
    image.loading = "lazy";
    image.src = project.image;
    visual.append(image);
  } else {
    visual.append(document.querySelector("#placeholder").content.cloneNode(true));
  }
  return visual;
}

function openProject(project, button) {
  lastWork = button;
  document.querySelector("#detail-body").replaceChildren(
    element("span", project.id + " / " + project.category, "small"),
    element("h2", project.title),
    createVisual(project),
    element("p", project.description),
  );
  detail.showModal();
}

function createWork(project) {
  const button = element("button", null, "work");
  button.dataset.category = project.filter;
  const meta = element("span", null, "meta");
  meta.append(element("strong", project.title), element("span", project.id + " ↗"));
  button.append(createVisual(project), meta, element("span", project.category, "category"));
  button.addEventListener("click", () => openProject(project, button));
  return button;
}

function filterWorks(selected) {
  const filter = selected.dataset.filter;
  filters.forEach(button => button.setAttribute("aria-pressed", String(button === selected)));
  gallery.classList.toggle("filtered", filter !== "all");
  for (const work of gallery.children) {
    work.hidden = filter !== "all" && work.dataset.category !== filter;
  }
}

if (projects.length) {
  document.querySelector("#work-index").textContent =
    "Index / " + projects[0].id + "–" + projects.at(-1).id;
}
gallery.append(...projects.map(createWork));
filters.forEach(button => button.addEventListener("click", () => filterWorks(button)));
document.querySelector("#close").addEventListener("click", () => detail.close());
detail.addEventListener("click", event => {
  if (event.target === detail) detail.close();
});
detail.addEventListener("close", () => lastWork?.focus());
setupHero(document.querySelector(".hero"));
