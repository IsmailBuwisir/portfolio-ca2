const account = "IsmailBuwisir";
const repoList = document.querySelector("#repositories");
const repoStatus = document.querySelector("#repo-status");
const retry = document.querySelector("#retry");
const dateFormat = new Intl.DateTimeFormat("en-IE", {
  day: "numeric",
  month: "short",
  year: "numeric",
});

// Some of my public repositories don't have descriptions on GitHub.
const descriptions = new Map([
  [
    "RecognitionHubproj",
    "A React prototype for sharing recognition with teammates.",
  ],
  ["Y2projectREPO", "Trolley tracking and maintenance events in SvelteKit."],
  [
    "assesmentismail",
    "Country Explorer with live filters for narrowing results.",
  ],
  [
    "portfolio-ca2",
    "My portfolio, built with Bootstrap and vanilla JavaScript.",
  ],
]);

function repoPreview(repo) {
  // Treat GitHub text as plain text and build links only under the known profile.
  const article = document.createElement("article");
  article.className = "col-md-4";
  const link = document.createElement("a");
  link.href =
    "https://github.com/" + account + "/" + encodeURIComponent(repo.name);
  link.textContent = repo.name;
  const description = document.createElement("p");
  description.textContent =
    repo.description ||
    descriptions.get(repo.name) ||
    "No description on GitHub.";
  const details = document.createElement("small");
  const date = new Date(repo.updated_at);
  const updated = Number.isNaN(date.getTime())
    ? "Unknown date"
    : "Updated " + dateFormat.format(date);
  const stars = repo.stargazers_count ?? 0;
  details.textContent = [
    repo.language || "Language unlisted",
    stars + (stars === 1 ? " star" : " stars"),
    updated,
  ].join(" · ");
  article.append(link, description, details);
  return article;
}

async function loadRepos() {
  retry.hidden = true;
  repoStatus.textContent = "Loading public repositories…";
  repoList.replaceChildren();
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10000);
  try {
    const response = await fetch(
      "https://api.github.com/users/" +
        account +
        "/repos?sort=updated&per_page=12",
      { signal: controller.signal },
    );
    if (response.status === 403 || response.status === 429) {
      repoStatus.textContent =
        "GitHub has limited requests. Try again later or use All repositories.";
      retry.hidden = false;
      return;
    }
    if (!response.ok) throw new Error();
    const data = await response.json();
    const repos = data
      .filter(
        (repo) =>
          typeof repo?.name === "string" &&
          /^[\w.-]+$/.test(repo.name) &&
          !/^\.{1,2}$/.test(repo.name) &&
          !repo.fork &&
          repo.size !== 0,
      )
      .slice(0, 3);
    repoList.replaceChildren(...repos.map(repoPreview));
    repoStatus.textContent = repos.length
      ? ""
      : "No public projects to display yet. Visit All repositories for the full list.";
  } catch {
    repoStatus.textContent =
      "GitHub updates are unavailable. Explore the projects above or visit All repositories.";
    retry.hidden = false;
  } finally {
    clearTimeout(timeout);
  }
}
retry.addEventListener("click", loadRepos);
loadRepos();
