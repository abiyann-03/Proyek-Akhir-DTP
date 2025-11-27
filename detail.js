const urlParams = new URLSearchParams(window.location.search);
const charId = urlParams.get("id");

const loader = document.getElementById("loader");
const content = document.getElementById("content");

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

async function getCharacterDetail() {
  if (!charId) {
    loader.innerText = "Error: ID Karakter tidak ditemukan.";
    return;
  }

  const API_URL = `https://api.jikan.moe/v4/characters/${charId}/full`;

  try {
    const response = await fetch(API_URL);
    const data = await response.json();
    const char = data.data;

    renderDetail(char);

    loader.style.display = "none";
    content.style.display = "flex";
  } catch (error) {
    console.error(error);
    loader.innerText = "Gagal menghubungi markas pusat (API Error).";
  }
}

function renderDetail(char) {
  const name = char.name.includes(",")
    ? char.name.split(",").reverse().join(" ").trim()
    : char.name;

  document.getElementById("char-img").src = char.images.jpg.image_url;
  document.getElementById("char-name").innerText = name;

  let bountyVal = bounties[name];
  if (!bountyVal) bountyVal = "Unknown";
  document.getElementById("char-bounty").innerText = bountyVal;

  document.getElementById("detail-name").innerText = name;
  document.getElementById("detail-kanji").innerText = char.name_kanji || "-";

  if (char.nicknames && char.nicknames.length > 0) {
    document.getElementById("detail-nicknames").innerText =
      char.nicknames.join(", ");
  } else {
    document.getElementById("detail-nicknames").innerText = "Tidak ada";
  }

  document.getElementById("detail-favorites").innerText = char.favorites
    ? char.favorites.toLocaleString()
    : "0";

  let aboutText =
    char.about || "Data intelijen belum tersedia untuk bajak laut ini.";
  aboutText = aboutText.replace(/\\n/g, "\n");
  document.getElementById("detail-about").innerText = aboutText;
}

getCharacterDetail();
