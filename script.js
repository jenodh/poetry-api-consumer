const poemsUrl = "https://poetrydb.org/random/3";

async function getPoems() {
  const response = await fetch(poemsUrl);
  const poems = await response.json();

  poems.forEach((poem) => {
    console.log(poem.title);
    console.log(poem.author);
    console.log(poem.lines);
  });
}

getPoems();
