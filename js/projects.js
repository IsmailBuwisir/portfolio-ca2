const filters = document.querySelectorAll("#filters button");
const projects = document.querySelectorAll("#work article");

function filterProjects(selected) {
  // Match whole tags so a project can belong to more than one category.
  const category = selected.dataset.filter;
  let count = 0;
  for (const project of projects) {
    const matches =
      category === "all" || project.dataset.tags.split(" ").includes(category);
    project.hidden = !matches;
    if (matches) count++;
  }
  for (const button of filters)
    button.setAttribute("aria-pressed", button === selected);
  document.querySelector("#count").textContent =
    count + (count === 1 ? " project" : " projects");
  document.querySelector("#empty").hidden = count > 0;
}
// Native buttons support Enter and Space without extra key handlers.
for (const button of filters)
  button.addEventListener("click", () => filterProjects(button));
filterProjects(filters[0]);
