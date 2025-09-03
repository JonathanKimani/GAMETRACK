document.getElementById("search").addEventListener("click", (e) => {
  e.preventDefault();
  const query = document.querySelector(".searchme").value.trim();

  if (query === "") {
    fetchGames();
    return;
  }

  searchGames(query);
});

async function searchGames(query) {
  try {
    const res = await fetch(
      `https://api.rawg.io/api/games?key=17b4daf14c04484aa2540410bc2f077e&search=${encodeURIComponent(query)}`
    );
    const data = await res.json();

    const slider = document.getElementById("game-slider");
    slider.innerHTML = ""; 

    if (data.results.length === 0) {
      slider.innerHTML = `<p>No games found for "${query}"</p>`;
      return;
    }

    data.results.forEach((game) => {
      const card = document.createElement("div");
      card.classList.add("card");

      card.innerHTML = `
        <img src="${game.background_image}" alt="${game.name}">
        <div class="card-content">
          <p>Base Game</p>
          <h3>${game.name}</h3>
          <button onclick="readMore(${game.id})">Read More</button>
        </div>
      `;
      slider.appendChild(card);
    });
  } catch (error) {
    console.error("Error searching games:", error);
  }
}



const slider = document.getElementById("game-slider");
const newReleasesSlider = document.getElementById("new-releases-slider");
const topRatedSlider = document.getElementById("top-rated-slider");
const upcomingSlider = document.getElementById("upcoming-slider");


const gameContainer = document.getElementById("game-slider");



async function fetchGames() {
  try {
    const res = await fetch(
      `https://api.rawg.io/api/games?key=17b4daf14c04484aa2540410bc2f077e&page_size=2000`
    );
    const data = await res.json();

    data.results.forEach(game => {
      const card = document.createElement("div");
      card.classList.add("card");

      card.innerHTML = `
        <img src="${game.background_image}" alt="${game.name}">
        <div class="card-content">
          <p>Base Game</p>
          <h3>${game.name}</h3>
          <button onclick="readMore(${game.id})">Read More</button>
        </div>
      `;

      slider.appendChild(card);
    });
  } catch (error) {
    console.error("Error fetching games:", error);
  }
}

async function fetchNewReleases() {
  try {
    const res = await fetch(
      `https://api.rawg.io/api/games?key=17b4daf14c04484aa2540410bc2f077e&dates=2025-01-01,2025-12-31&ordering=-released&page_size=200`
    );
    const data = await res.json();

    data.results.forEach(game => {
      const card = document.createElement("div");
      card.classList.add("card");

      card.innerHTML = `
        <img src="${game.background_image}" alt="${game.name}">
        <div class="card-content">
          <p>Released: ${game.released}</p>
          <h3>${game.name}</h3>
          <button onclick="readMore(${game.id})">Read More</button>
        </div>
      `;

      newReleasesSlider.appendChild(card);
    });
  } catch (error) {
    console.error("Error fetching new releases:", error);
  }
}

async function fetchTopRated() {
  try {
    const res = await fetch(
      `https://api.rawg.io/api/games?key=17b4daf14c04484aa2540410bc2f077e&ordering=-rating&page_size=200`
    );
    const data = await res.json();

    data.results.forEach(game => {
      const card = document.createElement("div");
      card.classList.add("card");

      card.innerHTML = `
        <img src="${game.background_image}" alt="${game.name}">
        <div class="card-content">
          <p>Rating:  ${game.rating}</p>
          <h3>${game.name}</h3>
          <button onclick="readMore(${game.id})">Read More</button>
        </div>
      `;

      topRatedSlider.appendChild(card);
    });
  } catch (error) {
    console.error("Error fetching top rated games:", error);
  }
}

async function fetchUpcomingGames() {
  try {
    const res = await fetch(
      `https://api.rawg.io/api/games?key=17b4daf14c04484aa2540410bc2f077e&dates=2025-09-01,2026-12-31&ordering=released&page_size=200`
    );
    const data = await res.json();

    data.results.forEach(game => {
      const card = document.createElement("div");
      card.classList.add("card");

      card.innerHTML = `
        <img src="${game.background_image}" alt="${game.name}">
        <div class="card-content">
          <p>Coming: ${game.released}</p>
          <h3>${game.name}</h3>
          <button onclick="readMore(${game.id})">Read More</button>
        </div>
      `;

      upcomingSlider.appendChild(card);
    });
  } catch (error) {
    console.error("Error fetching upcoming games:", error);
  }
}
fetchGames();
fetchNewReleases();
fetchTopRated();
fetchUpcomingGames();

const modal = document.getElementById("gameModal");
const modalBody = document.getElementById("modal-body");
const closeBtn = document.querySelector(".close-btn");



async function readMore(gameId) 

{
  try {
    const res = await fetch(
      `https://api.rawg.io/api/games/${gameId}?key=17b4daf14c04484aa2540410bc2f077e`
    );
    const game = await res.json();

    modalBody.innerHTML = `
      <h2 style="font-size: 24px; font-weight: bold; color: #fed23b; margin">${game.name}</h2>
      <img src="${game.background_image}" alt="${game.name}" style="width:100%; border-radius:8px; margin: 15px 0;">
      <p><strong>Released:</strong> ${game.released }</p>
      <p><strong>Rating:</strong>  ${game.rating }</p>
      <p><strong>Genres:</strong> ${game.genres.map(g => g.name).join(", ")}</p>
      <p style="margin-top: 15px;">${game.description_raw}</p>

      <button class="wishlist-btn" onclick="addToWishlist('${game.id}', '${game.name}', '${game.background_image}')" ;">
         Add to Wishlist  
      </button>
    `; 

    modal.style.display = "flex";
  } catch (error) {
    console.error("Error fetching game details:", error);
    modalBody.innerHTML = `<p style="color:red;">Failed to load game details.</p>`;
    modal.style.display = "flex";
  }
}

closeBtn.onclick = () => (modal.style.display = "none");

window.onclick = (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
  }
};
function addToWishlist(id, title, image) {
  let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

  if (!wishlist.some(game => game.id === id)) {
    wishlist.push({ id, title, image });
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
    alert(`${title} has been added to your wishlist!`);
  } else {
    alert(`${title} is already in your wishlist.`);
  }
}



