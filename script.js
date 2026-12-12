/* Discover a poem - get one random poem function */
const randomPoemUrl = "https://poetrydb.org/random/1";

const poemContainer = document.querySelector("#poem-container");
const discoverButton = document.querySelector("#discover-button");

discoverButton.addEventListener("click", getPoem);

async function getPoem() {
  const response = await fetch(randomPoemUrl);

  if (!response.ok) {
    console.log("Something went wrong");
    return;
  }

  const data = await response.json();

  if (!Array.isArray(data)) {
    console.log("The API response is not an array");
    return;
  }

  const poem = data[0];

  displayPoem(poem);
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
