// --- KONFIGURASI ---
// Endpoint API Jikan untuk karakter One Piece
const API_URL = "https://api.jikan.moe/v4/anime/21/characters";

const grid = document.getElementById("grid");
const loader = document.getElementById("loader");
const searchInput = document.getElementById("search-input");
let allCharacters = [];

// Data Bounty Manual (Harga Buronan)
const bounties = {
  "Monkey D. Luffy": "3,000,000,000",
  "Roronoa Zoro": "1,111,000,000",
  Nami: "366,000,000",
  Usopp: "500,000,000",
  Sanji: "1,032,000,000",
  "Tony Tony Chopper": "1,000",
  "Nico Robin": "930,000,000",
  Franky: "394,000,000",
  Brook: "383,000,000",
  Jinbe: "1,100,000,000",
  Shanks: "4,048,900,000",
  Kaido: "4,611,100,000",
  "Big Mom": "4,388,000,000",
  "Gol D. Roger": "5,564,800,000",
  "Marshall D. Teach": "3,996,000,000",
};

// FUNGSI UTAMA
async function fetchCharacters() {
  loader.style.display = "block";
  try {
    const response = await fetch(API_URL);
    const data = await response.json();

    allCharacters = data.data.sort((a, b) => b.favorites - a.favorites);

    renderPosters(allCharacters);
  } catch (error) {
    console.error(error);
    grid.innerHTML =
      '<h3 style="color:white; text-align:center;">Gagal memuat data. API sibuk.</h3>';
  } finally {
    loader.style.display = "none";
  }
}

function renderPosters(chars) {
  grid.innerHTML = "";

  if (chars.length === 0) {
    grid.innerHTML = '<h3 style="color:white;">Karakter tidak ditemukan.</h3>';
    return;
  }

  chars.forEach((item) => {
    const name = item.character.name;
    const displayName = name.includes(",")
      ? name.split(",").reverse().join(" ").trim()
      : name;

    const imgUrl = item.character.images.jpg.image_url;
    const charId = item.character.mal_id;

    let bounty = bounties[displayName];
    if (!bounty) {
      bounty = Math.floor(Math.random() * 50000000).toLocaleString();
    }

    const card = document.createElement("div");
    card.classList.add("wanted-poster");

    card.onclick = () => {
      window.location.href = `detail.html?id=${charId}`;
    };

    card.innerHTML = `
            <div class="poster-title">WANTED</div>
            <div class="poster-sub">DEAD OR ALIVE</div>
            
            <div class="image-area">
                <img src="${imgUrl}" alt="${displayName}">
            </div>
            
            <div class="name-area">${displayName}</div>
            
            <div class="bounty-section">
                <span class="belly-icon">B</span>
                <span>${bounty}</span>
                <span>-</span>
            </div>
        `;

    grid.appendChild(card);
  });
}

searchInput.addEventListener("input", (e) => {
  const keyword = e.target.value.toLowerCase();
  const filtered = allCharacters.filter((item) =>
    item.character.name.toLowerCase().includes(keyword)
  );
  renderPosters(filtered);
});

fetchCharacters();
