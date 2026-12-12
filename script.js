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

  const lines = document.createElement("p");
  lines.textContent = poem.lines.join("\n");

  poemContainer.replaceChildren(title, author, lines);
}

/* Featured poets - show poet cards dynamically */
const poetContainer = document.querySelector("#poet-container");

featuredPoets.forEach((poet) => {
  const poetCard = document.createElement("article");
  poetCard.classList.add("poet-card");
  poetCard.style.backgroundImage = `url("${poet.image}")`;

  const fullName = document.createElement("h3");
  fullName.textContent = `${poet.firstName} ${poet.lastName}`;

  const period = document.createElement("p");
  period.textContent = poet.period;

  poetContainer.append(poetCard);
  poetCard.append(fullName, period);
});
