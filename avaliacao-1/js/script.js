const API = "https://rickandmortyapi.com/api";

const charsContainer = document.querySelector(".chars-container");
const procurarInput = document.querySelector("#procurar");
const speciesFilter = document.querySelector("#species");
const genderFilter = document.querySelector("#gender");
const statusFilter = document.querySelector("#status");
const prevPageButton = document.getElementById("prev");
const nextPageButton = document.getElementById("next");
const filtrarButton = document.getElementById("filtrar");

let currentPage = 1;
let maximumPage = 42;
let characterName = '';
let species = '';
let gender = '';
let characterStatus = '';


const traducoes = { 
    "Alive": "Vivo",
    "Dead": "Morto",
    "unknown": "Desconhecido",
};

async function render({ characters }) {
  if (characters.length > 0) {
    charsContainer.innerHTML = ""; 
        characters.forEach((character) => {
            const charElement = document.createElement("div");
            charElement.classList.add("char");
            charElement.innerHTML = `
            <img src="${character.image}" alt="">
            <div class="char-info">
                <h3>${character.name}</h3>
                <span>${traducoes[character.status]}</span>
            </div>
        `;
        charsContainer.appendChild(charElement);
    
        charElement.addEventListener("click", () => {
        const characterId = character.id;
        let filters = '';
            if (characterName) filters += `&name=${characterName}`;
            if (species) filters += `&species=${species}`;
            if (gender) filters += `&gender=${gender}`;
            if (characterStatus) filters += `&status=${characterStatus}`;
        window.location.href = `detalhes.html?id=${characterId}&page=${currentPage}` + filters;
        });
    });
  } else {
        charsContainer.innerHTML = '<p class="no-characters-found">Nenhum personagem encontrado.Tente outros filtros!</p>';
  }
}

async function getFilters() {
    let filters = '';
    if (characterName) filters += `&name=${characterName}`;
    if (species) filters += `&species=${species}`;
    if (gender) filters += `&gender=${gender}`;
    if (characterStatus) filters += `&status=${characterStatus}`;
    return filters;
}

async function handleFilterClick() {
    characterName = procurarInput.value.trim();
    species = speciesFilter.value;
    gender = genderFilter.value;
    characterStatus = statusFilter.value;
    page = 1;
    let filters = await getFilters();
    window.location.href = `index.html?page=1`+ filters;
}


async function getCharacters(page) {

  try {
    let filters = await getFilters ();
    const response = await fetch (
      `${API}/character?page=${page}` + filters
    );

    const characters = await response.json();
    maximumPage = characters.info.pages
    return characters.results;

} catch (error) {
    console.error(error);
    return [];
  }
}

function handleFilterChange() {
  return async () => {
    document.getElementById("actualPage").innerHTML = 1;
    currentPage = 1;
  };
}

function handlePageChange(operation) {
  return async () => {
    let filters = await getFilters();
    if (operation === 'next') {
        if (currentPage < maximumPage)  currentPage = parseInt(currentPage) + 1;
        window.location.href = `index.html?page=${currentPage}` + filters;
    } else if (operation === 'prev') {
        parseInt(currentPage) === parseInt(1) ? currentPage = 1 : currentPage = parseInt(currentPage) -1;
        window.location.href = `index.html?page=${currentPage}` + filters;
    } else if (operation === 'first') {
        window.location.href = `index.html?page=1`+ filters;
    } else if (operation === 'last') {
        window.location.href = `index.html?page=${maximumPage}`+ filters;
    }    
  };
}

function addListeners() {
    speciesFilter.addEventListener("change", handleFilterChange());
    genderFilter.addEventListener("change", handleFilterChange());
    statusFilter.addEventListener("change", handleFilterChange());
    filtrarButton.addEventListener("click", handleFilterClick);
    document.getElementById("prev").addEventListener("click", handlePageChange('prev'));
    document.getElementById("next").addEventListener("click", handlePageChange('next'));
    document.getElementById("first").addEventListener("click", handlePageChange('first'));
    document.getElementById("last").addEventListener("click", handlePageChange('last'));
}

async function main() {
  const urlParams = new URLSearchParams(window.location.search);
    page = urlParams.get("page");
    characterName = urlParams.get("name");
    species = urlParams.get("species");
    gender = urlParams.get("gender");
    characterStatus = urlParams.get("status");
  if (page > 0) {
    currentPage = page
    document.getElementById("actualPage").innerHTML = currentPage;
  }
  addListeners();
  const characters = await getCharacters(currentPage);
    if (characterName) document.getElementById("procurar").value = characterName;
    if (species) document.getElementById("species").value = species;
    if (gender) document.getElementById("gender").value = gender;
    if (characterStatus) document.getElementById("status").value = characterStatus;
  render({ characters });
}

main();
