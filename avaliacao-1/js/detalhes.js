const API = "https://rickandmortyapi.com/api";

const traducoes = {
  "Male": "Masculino",
  "Female": "Feminino",
  "Unknown": "Desconhecido",
  "unknown": "Desconhecido",
  "Alive": "Vivo",
  "Dead": "Morto",
  "Human": "Humano",
  "undefined": "Desconhecido",
  "Genderless": "Sem gênero",
  "Mythological Creature": "Criatura mitológica",
  "Robot": "Rôbo",
  "Poopybutthole": "Poopybutthole",
  "Humanoid": "Humanoide",
  "Disease": "Doença",
  "Alien": "Alien",
  "Animal": "Animal",
  "Alive": "Vivo",
"Dead": "Morto",
"unknown": "Desconhecido",
};

async function getCharacterDetails(id) {
  const response = await fetch(`${API}/character/${id}`);
  const character = await response.json();
  return character;
}

async function renderDetails(id) {
  const character = await getCharacterDetails(id);

  document.getElementById("id").textContent = `ID: ${character.id}`
  document.getElementById("name").textContent = `Nome: ${character.name}`;
  document.getElementById("especie").textContent = `Espécie: ${traducoes[character.species]}`;
  document.getElementById("status").textContent = `Status: ${traducoes[character.status]}`;
  document.getElementById("genero").textContent = `Gênero: ${traducoes[character.gender]}`;
  
  const imagemDiv = document.getElementById("imagem");
  const imagem = document.createElement("img");
  imagem.src = character.image;
  imagemDiv.appendChild(imagem);
}

async function getFiltersPage(characterNameFilter, speciesFilter, genderFilter, characterStatusFilter) {
  let filters = '';
  if (characterNameFilter) filters += `&name=${characterNameFilter}`;
  if (speciesFilter) filters += `&species=${speciesFilter}`;
  if (genderFilter) filters += `&gender=${genderFilter}`;
  if (characterStatusFilter) filters += `&status=${characterStatusFilter}`;
  return filters;
}

async function main() {
  const urlParams = new URLSearchParams(window.location.search);
  const characterId = urlParams.get("id");
  const currentPage = urlParams.get("page");
  const characterNameFilter = urlParams.get("name");
  const speciesFilter = urlParams.get("species");
  const genderFilter = urlParams.get("gender");
  const characterStatusFilter = urlParams.get("status");
  let filters = await getFiltersPage(characterNameFilter, speciesFilter, genderFilter, characterStatusFilter);
  
  if (characterId) {
    renderDetails(characterId);
  }

  document.getElementById("voltar").addEventListener("click", () => {
    window.location.href = `index.html?page=${currentPage}` + filters;
  });
}

main();
