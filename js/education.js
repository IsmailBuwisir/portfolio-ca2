const yearSelect = document.querySelector("#year");
const results = document.querySelector("#results");
const summary = document.querySelector("#summary");
const reloadYears = document.querySelector("#reload-years");
let years = [];

function renderYear() {
  results.replaceChildren();
  const year = years[yearSelect.selectedIndex];
  const modules = year.modules.filter(
    (module) => typeof module?.name === "string" && module.name.trim(),
  );
  if (!modules.length) {
    summary.textContent = "No modules listed for this year.";
    return;
  }
  const table = document.createElement("table");
  table.className = "table";
  table.createCaption().textContent =
    "Year " + year.year + " · Selected modules";
  const header = table.createTHead().insertRow();
  const showSemester = modules.some((module) => module.semester != null);
  const showGrades = modules.some((module) => module.grade != null);
  const headings = ["Module"];
  if (showSemester) headings.push("Semester");
  if (showGrades) headings.push("Grade");
  for (const title of headings) {
    const cell = document.createElement("th");
    cell.scope = "col";
    cell.textContent = title;
    header.append(cell);
  }
  const body = table.createTBody();
  const marks = [];
  let completed = 0;
  for (const module of modules) {
    const row = body.insertRow();
    row.insertCell().textContent = module.name;
    if (showSemester) row.insertCell().textContent = module.semester ?? "—";
    // A missing grade is never counted as zero. Only average valid percentages.
    const grade = module.grade;
    const numeric = Number.isFinite(grade) && grade >= 0 && grade <= 100;
    const letter =
      typeof grade === "string" && /^[A-F][+-]?$|^(Pass|Fail)$/i.test(grade);
    if (numeric) marks.push(grade);
    if (numeric || letter || module.completed === true) completed++;
    if (showGrades)
      row.insertCell().textContent = numeric ? grade + "%" : letter ? grade : "—";
  }
  results.append(table);
  summary.textContent = completed
    ? completed + " completed out of " + modules.length + " listed modules."
    : "Examples from the TU Dublin course catalogue.";
  if (marks.length && marks.length === completed) {
    const total = marks.reduce((sum, value) => sum + value, 0);
    summary.textContent +=
      " Unweighted average: " + (total / marks.length).toFixed(1) + "%.";
  }
}

async function loadYears() {
  yearSelect.disabled = true;
  reloadYears.hidden = true;
  summary.textContent = "Loading modules…";
  try {
    const response = await fetch("data/grades.json");
    if (!response.ok) throw new Error();
    const data = await response.json();
    years = data.filter(
      (item) => Number.isInteger(item?.year) && Array.isArray(item.modules),
    );
    if (!years.length) throw new Error();
    yearSelect.replaceChildren(
      ...years.map((item) => new Option("Year " + item.year, item.year)),
    );
    yearSelect.disabled = false;
    renderYear();
  } catch {
    yearSelect.replaceChildren(new Option("Unavailable"));
    results.replaceChildren();
    summary.textContent =
      "Couldn’t load the module list. Check your connection or visit the course catalogue.";
    reloadYears.hidden = false;
  }
}
yearSelect.addEventListener("change", renderYear);
reloadYears.addEventListener("click", loadYears);
loadYears();
