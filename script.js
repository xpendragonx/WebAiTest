const GRID_SIZE = 50;
const TILE_WIDTH = 48;
const TILE_HEIGHT = 24;

const world = document.getElementById("isoWorld");
const resetSelectionBtn = document.getElementById("resetSelectionBtn");
const messageLog = document.getElementById("messageLog");
const promptForm = document.getElementById("promptForm");
const promptInput = document.getElementById("promptInput");

function createTile(row, col) {
  const tile = document.createElement("button");
  tile.type = "button";
  tile.className = "tile";
  tile.dataset.row = String(row);
  tile.dataset.col = String(col);
  tile.setAttribute("aria-label", `Tile row ${row + 1}, column ${col + 1}`);

  const x = (col - row) * (TILE_WIDTH / 2) + 1200;
  const y = (col + row) * (TILE_HEIGHT / 2);
  tile.style.left = `${x}px`;
  tile.style.top = `${y}px`;

  tile.addEventListener("click", () => {
    tile.classList.toggle("selected");
  });

  return tile;
}

function buildWorld() {
  for (let row = 0; row < GRID_SIZE; row += 1) {
    for (let col = 0; col < GRID_SIZE; col += 1) {
      world.appendChild(createTile(row, col));
    }
  }
}

function appendMessage(author, text, roleClass) {
  const article = document.createElement("article");
  article.className = `message ${roleClass}`;
  const title = document.createElement("h3");
  title.textContent = author;
  const body = document.createElement("p");
  body.textContent = text;
  article.append(title, body);
  messageLog.appendChild(article);
  messageLog.scrollTop = messageLog.scrollHeight;
}

resetSelectionBtn.addEventListener("click", () => {
  world.querySelectorAll(".tile.selected").forEach((tile) => {
    tile.classList.remove("selected");
  });
});

promptForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const prompt = promptInput.value.trim();
  if (!prompt) {
    return;
  }

  appendMessage("You", prompt, "user");

  const response =
    "Great idea. Break the task into tiny features: define one screen, one interaction, and one success check. I can help you design each step.";
  appendMessage("Companion", response, "ai");

  promptInput.value = "";
});

buildWorld();
