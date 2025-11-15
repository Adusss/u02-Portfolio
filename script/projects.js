const GITHUB_USERNAME = "Adusss";
const container = document.getElementById("projects-container");
const loadingText = document.querySelector(".loading-info");

const projectImages = {
  "u01-portfoliosida": "/images/u1.png",
  "Custom-Gallery": "/images/CustomGallery.png",
};

function createProjectCard(repo) {
  const card = document.createElement("div");
  card.classList.add("projects");

  const imgSrc = projectImages[repo.name] || "images/projects-img/Rectangle4.png";

  card.innerHTML = `
    <div class="projects-img-box">
      <img class="projects-img" src="${imgSrc}" alt="project image" />
    </div>

    <div class="projects-text-down">
      <h2 class="project-title">${repo.name}</h2>
      <p class="project-text">${repo.description || "No description available"}</p>

      <p class="project-text-tech">
        <strong>Tech stack :</strong> ${repo.language || "Unknown"}
      </p>

      <div class="project-down-links">
        <div class="projects-live-left">
          <img src="images/icons/akar-icons_link-chain.png" alt="icon" />
          <a href="${repo.homepage || "#"}">Live Preview</a>
        </div>

        <div class="projects-code-right">
          <img src="images/icons/akar-icons_github-fill.png" alt="icon" />
          <a href="${repo.html_url}">View Code</a>
        </div>
      </div>
    </div>
  `;

  return card;
}

async function loadProjects() {
  try {
    const response = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos`);
    const repos = await response.json();

    loadingText.remove();

    repos.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));

    repos.forEach((repo) => {
      const card = createProjectCard(repo);

      card.classList.add("fade-in");
      container.appendChild(card);

      setTimeout(() => {
        card.classList.add("visible");
      }, 100);
    });
  } catch (error) {
    console.log("error loading projects", error);
    loadingText.textContent = "not working load github projects";
  }
}

loadProjects();
