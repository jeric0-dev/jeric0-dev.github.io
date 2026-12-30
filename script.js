const navToggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".nav");
navToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  nav.classList.remove("open");
  navToggle.setAttribute("aria-expanded", "false");
}));
document.getElementById("year").textContent = new Date().getFullYear();

// Public repositories are loaded from GitHub. No token or login is required.
async function loadRepositories() {
  const status = document.getElementById("github-status");
  const grid = document.getElementById("repo-grid");
  try {
    const response = await fetch("https://api.github.com/users/jeric0-dev/repos?sort=updated&per_page=9&type=owner", {
      headers: { "Accept": "application/vnd.github+json" }
    });
    if (!response.ok) throw new Error("GitHub API returned " + response.status);
    const repos = (await response.json()).filter(repo => !repo.fork).slice(0, 6);
    if (!repos.length) {
      status.textContent = "No public, non-fork repositories were returned. Visit the GitHub profile to explore projects.";
      return;
    }
    status.textContent = "Latest public repositories";
    grid.innerHTML = repos.map(repo => {
      const safeName = escapeHtml(repo.name);
      const safeDescription = escapeHtml(repo.description || "Public repository on GitHub.");
      const language = escapeHtml(repo.language || "Code");
      return `<a class="repo-card" href="${repo.html_url}" target="_blank" rel="noopener noreferrer">
        <h4>↗ ${safeName}</h4><p>${safeDescription}</p>
        <div class="repo-meta"><span>● ${language}</span><span>★ ${repo.stargazers_count}</span><span>⑂ ${repo.forks_count}</span></div>
      </a>`;
    }).join("");
  } catch (error) {
    status.textContent = "Could not load repositories right now. Visit github.com/jeric0-dev to see public projects.";
  }
}
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c]));
}
loadRepositories();
