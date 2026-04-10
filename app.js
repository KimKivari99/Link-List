main();

function main() {
  loadTheme();
  const links = getLinks();
  renderCards(links);
  setupForm();
  setupTheme();
}

function getLinks() {
  return JSON.parse(localStorage.getItem("links")) || [];
}

function saveLinks(links) {
  localStorage.setItem("links", JSON.stringify(links));
}

function loadTheme() {
  const savedTheme = localStorage.getItem("theme") || "light";
  document.documentElement.setAttribute("data-bs-theme", savedTheme);

  const toggle = document.getElementById("themetoggle");
  toggle.checked = savedTheme === "dark";
}

function setupTheme() {
  const toggle = document.getElementById("themetoggle");

  toggle.addEventListener("change", () => {
    const theme = toggle.checked ? "dark" : "light";

    document.documentElement.setAttribute("data-bs-theme", theme);
    localStorage.setItem("theme", theme);
  });
}

function pasteLinkFromClipboard() {
  navigator.clipboard
    .readText()
    .then((text) => {
      const urlInput = document.getElementById("url");
      urlInput.value = text;
    })
    .catch((err) => {
      console.error("Failed to read clipboard contents: ", err);
    });
}

function setupForm() {
  const form = document.getElementById("link-form");

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const title = document.getElementById("title").value;
    const description = document.getElementById("description").value;
    const url = document.getElementById("url").value;

    const newLink = { title, description, url };

    const links = getLinks();
    links.push(newLink);
    saveLinks(links);

    renderCards(links);
    form.reset();
  });
}

function setupDeleteButtons() {
  const buttons = document.querySelectorAll(".delete-btn");

  buttons.forEach((button) => {
    button.addEventListener("click", function () {
      const index = this.dataset.index;

      const links = getLinks();
      links.splice(index, 1);

      saveLinks(links);
      renderCards(links);
    });
  });
}

function renderCards(websites) {
  const cardContainer = document.getElementById("card-container");
  cardContainer.innerHTML = "";

  if (!websites || websites.length === 0) {
    cardContainer.innerHTML = `
            <div class="col-12">
                <div class="text-center py-5">
                    <h4 class="text-muted">Et ole vielä tallentanut verkkosivuja linkkilistaan.</h4>
                    <p class="text-muted">Lisää verkkosivuja nähdäksesi ne tässä.</p>
                </div>
            </div>
        `;
    return;
  }

  websites.forEach((site, index) => {
    const card = document.createElement("div");
    card.className = "col-12 col-sm-6 col-lg-4";

    card.innerHTML = `
            <div class="card h-100">
                <div class="card-body d-flex flex-column">
                    <h5 class="card-title">${site.title}</h5>
                    <p class="card-text">${site.description}</p>

                    <div class="mt-auto d-flex gap-2">
                        <a href="${site.url}" class="btn btn-primary" target="_blank">
                            Mene sivulle
                        </a>
                        <button class="btn btn-danger delete-btn" data-index="${index}">
                            Poista listalta
                        </button>
                    </div>
                </div>
            </div>
        `;

    cardContainer.appendChild(card);
  });

  setupDeleteButtons();
}
