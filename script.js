const poemsUrl = "https://poetrydb.org/random/3";

async function getPoems() {
  const response = await fetch(poemsUrl);
  const data = await response.json();
  console.log(data);
}

getPoems();
