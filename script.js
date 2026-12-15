/* Discover a poem - load one random poem */
const randomPoemUrl = "https://poetrydb.org/random/1";

const poemContainer = document.querySelector("#poem-container");
const discoverButton = document.querySelector("#discover-button");
const errorMessage = document.querySelector("#error-message");
const loadingMessage = document.querySelector("#loading-message");

discoverButton.addEventListener("click", getPoem);

async function getPoem() {
  try {
    loadingMessage.textContent = "Loading a poem...";
    errorMessage.textContent = "";

    discoverButton.disabled = true;

    const response = await fetch(randomPoemUrl);

    if (!response.ok) {
      errorMessage.textContent = "Couldn't load a poem. Please try again.";
      return;
    }

    const data = await response.json();

    if (!Array.isArray(data)) {
      errorMessage.textContent = "Couldn't load a poem. Please try again.";
      return;
    }

    const poem = data[0];

    displayPoem(poem);
  } catch (error) {
    console.error(error);
    errorMessage.textContent = "Couldn't load a poem. Please try again.";
  } finally {
    loadingMessage.textContent = "";
    discoverButton.disabled = false;
  }
}

getPoem();

function displayPoem(poem) {
  const title = document.createElement("h4");
  title.textContent = poem.title;

  const author = document.createElement("p");
  author.textContent = poem.author;

  const lines = document.createElement("div");
  lines.classList.add("poem-lines");

  poem.lines.forEach((line) => {
    const poemLine = document.createElement("p");
    poemLine.textContent = line;

    lines.appendChild(poemLine);
  });

  poemContainer.replaceChildren(title, author, lines);
}

/* Featured poets - show poet cards dynamically */
const poetContainer = document.querySelector("#poet-container");

featuredPoets.forEach((poet) => {
  const poetCard = document.createElement("article");
  poetCard.classList.add("poet-card");
  poetCard.style.backgroundImage = `url("${poet.image}")`;

  const fullName = document.createElement("h3");
  fullName.textContent = `${poet.firstName}\n${poet.lastName}`;

  const period = document.createElement("p");
  period.textContent = poet.period;

  poetContainer.append(poetCard);
  poetCard.append(fullName, period);
});

/* Selected poems - show selected poem from the API */
const selectedPoemUrls = [
  "https://poetrydb.org/title/Ozymandias",
  "https://poetrydb.org/title/A%20Birthday",
  "https://poetrydb.org/title/Hope%20is%20the%20thing%20with%20feathers",
  "https://poetrydb.org/title/The%20Tyger",
];

const selectedPoemContainer = document.querySelector(
  "#selected-poem-container",
);

const selectedPoemError = document.querySelector("#selected-poem-error");

async function getSelectedPoems() {
  try {
    selectedPoemError.textContent = "";
    const responses = await Promise.all(
      selectedPoemUrls.map((url) => fetch(url)),
    );

    if (responses.some((response) => !response.ok)) {
      selectedPoemError.textContent = "The poems are currently unavailable.";
      selectedPoemContainer.replaceChildren();
      return;
    }

    const poems = await Promise.all(
      responses.map((response) => response.json()),
    );

    if (poems.some((poem) => !Array.isArray(poem) || poem.length === 0)) {
      selectedPoemError.textContent = "The poems are currently unavailable.";
      selectedPoemContainer.replaceChildren();
      return;
    }

    const allPoems = poems.flat();

    const filteredPoems = allPoems.filter(
      (poem) =>
        poem.title === "Ozymandias" ||
        poem.title === "Hope is the thing with feathers" ||
        poem.title === "The Tyger" ||
        (poem.title === "A Birthday" && poem.author === "Christina Rossetti"),
    );

    if (filteredPoems.length !== 4) {
      selectedPoemError.textContent = "The poems are currently unavailable.";
      selectedPoemContainer.replaceChildren();
      return;
    }

    filteredPoems.forEach((poem, index) => {
      const poemCard = document.createElement("a");
      poemCard.classList.add("poem-card");

      const poemNumber = document.createElement("span");
      poemNumber.textContent = String(index + 1).padStart(2, "0");
      poemNumber.classList.add("poem-number");

      const poemTitle = document.createElement("h4");
      poemTitle.textContent = poem.title;
      poemTitle.classList.add("poem-title");

      const poemAuthor = document.createElement("p");
      poemAuthor.textContent = poem.author;
      poemAuthor.classList.add("poem-author");

      const poemArrow = document.createElement("img");
      poemArrow.src = "assets/icons/arrow.svg";
      poemArrow.alt = "";
      poemArrow.classList.add("poem-arrow");

      const poemInfo = document.createElement("div");
      poemInfo.classList.add("poem-info");

      poemInfo.append(poemTitle, poemAuthor);

      poemCard.append(poemNumber, poemInfo, poemArrow);
      selectedPoemContainer.append(poemCard);
    });
  } catch (error) {
    console.error(error);
    selectedPoemError.textContent = "The poems are currently unavailable.";
    selectedPoemContainer.replaceChildren();
  }
}

getSelectedPoems();

/* Header */
const header = document.querySelector(".site-header");
const hero = document.querySelector("#top");

const observer = new IntersectionObserver((entries) => {
  const heroIsVisible = entries[0].isIntersecting;

  header.classList.toggle("is-visible", !heroIsVisible);
});

observer.observe(hero);

/* Navigation menu */
const menuToggle = document.querySelector(".menu-toggle");
const siteMenu = document.querySelector(".site-menu");
const menuIcon = document.querySelector(".menu-icon");
const closeIcon = document.querySelector(".close-icon");
const menuToggleText = document.querySelector(".menu-toggle-text");

/* Toggle menu */
menuToggle.addEventListener("click", () => {
  const isOpen = siteMenu.classList.toggle("is-open");

  /* Toggle icons */
  menuIcon.style.display = isOpen ? "none" : "block";
  closeIcon.style.display = isOpen ? "block" : "none";

  /* Toggle menu text */
  menuToggleText.textContent = isOpen ? "Close menu" : "Menu";

  /* Update accessibility attributes */
  menuToggle.setAttribute("aria-expanded", isOpen);
  menuToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
});

/* Get all menu links */
const menuLinks = document.querySelectorAll(".site-menu-links a");

/* Close menu when a link is clicked */
menuLinks.forEach((link) => {
  link.addEventListener("click", () => {
    siteMenu.classList.remove("is-open");

    menuIcon.style.display = "block";
    closeIcon.style.display = "none";

    menuToggleText.textContent = "Menu";

    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open menu");
  });
});

/* Close menu with Escape key */
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && siteMenu.classList.contains("is-open")) {
    siteMenu.classList.remove("is-open");

    menuIcon.style.display = "block";
    closeIcon.style.display = "none";

    menuToggleText.textContent = "Menu";

    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open menu");
  }
});
