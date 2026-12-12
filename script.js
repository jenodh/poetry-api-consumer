/* Discover a poem - get one random poem function */
const randomPoemUrl = "https://poetrydb.org/random/1";

const poemContainer = document.querySelector("#poem-container");
const discoverButton = document.querySelector("#discover-button");
const errorMessage = document.querySelector("#error-message");

discoverButton.addEventListener("click", getPoem);

async function getPoem() {
  try {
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

    errorMessage.textContent = "";

    const poem = data[0];

    displayPoem(poem);
  } catch (error) {
    console.error(error);
    errorMessage.textContent = "Couldn't load a poem. Please try again.";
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
