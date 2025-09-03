function loadWishlist() {
  const wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
  const container = document.getElementById("wishlist-container");
  container.innerHTML = "";

  if (wishlist.length === 0) {
    container.innerHTML = "<p class='text-gray-500'>Your wishlist is empty.</p>";
    return;
  }

  wishlist.forEach(game => {
    const card = document.createElement("div");
    card.className = "bg-white shadow-lg rounded-lg p-4";

    card.innerHTML = `
      <img src="${game.image}" alt="${game.title}" class="rounded-lg mb-2 w-full h-40 object-cover bg-#1f2937">
      <h3 class="text-lg font-semibold">${game.title}</h3>
    `;

    container.appendChild(card);
  });
}

document.addEventListener("DOMContentLoaded", loadWishlist);
