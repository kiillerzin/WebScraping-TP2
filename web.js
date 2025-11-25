const container = document.getElementById("games-container");

async function loadGames() {
  try {
    const res = await fetch("https://jsonfakery.com/games/simple-paginate");
    const response = await res.json();
    const games = response.data;

    games.forEach(game => {
      const card = document.createElement("div");
      card.classList.add("game-card");

      const img = game.image;
      const name = game.title || game.name || "Sem título";

      card.innerHTML = `
        <img src="${img}" alt="${name}" onerror="this.onerror=null; this.src='https://placehold.co/300x300';">
        <h3>${name}</h3>
      `;

      container.appendChild(card);
    });

  } catch (error) {
    console.error("Erro ao carregar jogos:", error);
  }
}

loadGames();