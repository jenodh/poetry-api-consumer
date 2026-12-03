const poemsUrl = "https://poetrydb.org/random/3";

async function getPoems() {
  const response = await fetch(poemsUrl);
  console.log(response);
}

getPoems();
