const poemsUrl = "https://poetrydb.org/random/3";

async function getPoems() {
  const response = await fetch(poemsUrl);

  if (!response.ok) {
    console.log("Something went wrong");
    return;
  }

  const poems = await response.json();

  if (!Array.isArray(poems)) {
    console.log("The API response is not an array");
    return;
  }

  poems.forEach((poem) => {
    console.log(poem.title);
    console.log(poem.author);
    console.log(poem.lines);
  });
}

getPoems();
