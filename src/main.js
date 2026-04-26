const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const hud = document.getElementById('hud');

const TILE = 24;
const WORLD_W = 240;
const WORLD_H = 120;
const GRAVITY = 0.45;

const Tile = {
  AIR: 0,
  DIRT: 1,
  GRASS: 2,
  STONE: 3
};

const tileColors = {
  [Tile.DIRT]: '#7e563f',
  [Tile.GRASS]: '#4f8f3a',
  [Tile.STONE]: '#76808f'
};

const tileNames = ['Air', 'Dirt', 'Grass', 'Stone'];

const world = Array.from({ length: WORLD_H }, () => Array(WORLD_W).fill(Tile.AIR));

function surfaceHeight(x) {
  return Math.floor(48 + Math.sin(x * 0.08) * 5 + Math.sin(x * 0.02) * 7);
}

for (let x = 0; x < WORLD_W; x++) {
  const s = surfaceHeight(x);
  for (let y = s; y < WORLD_H; y++) {
    if (y === s) world[y][x] = Tile.GRASS;
    else if (y < s + 5) world[y][x] = Tile.DIRT;
    else world[y][x] = Tile.STONE;
  }
}

const player = {
  x: 20 * TILE,
  y: 20 * TILE,
  w: TILE * 0.8,
  h: TILE * 1.6,
  vx: 0,
  vy: 0,
  onGround: false,
  selectedTile: Tile.DIRT,
  inventory: { [Tile.DIRT]: 30, [Tile.GRASS]: 15, [Tile.STONE]: 15 }
};

const keys = new Set();
window.addEventListener('keydown', e => {
  keys.add(e.key.toLowerCase());
  if (e.key === '1') player.selectedTile = Tile.DIRT;
  if (e.key === '2') player.selectedTile = Tile.GRASS;
  if (e.key === '3') player.selectedTile = Tile.STONE;
});
window.addEventListener('keyup', e => keys.delete(e.key.toLowerCase()));

let cameraX = 0;
let cameraY = 0;

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener('resize', resize);
resize();

function toTile(px) {
  return Math.floor(px / TILE);
}

function isSolidAtPixel(px, py) {
  const tx = toTile(px);
  const ty = toTile(py);
  if (tx < 0 || tx >= WORLD_W || ty < 0 || ty >= WORLD_H) return false;
  return world[ty][tx] !== Tile.AIR;
}

function moveAndCollide() {
  player.vy += GRAVITY;

  player.x += player.vx;
  if (player.vx > 0) {
    if (isSolidAtPixel(player.x + player.w, player.y + 2) || isSolidAtPixel(player.x + player.w, player.y + player.h - 2)) {
      player.x = Math.floor((player.x + player.w) / TILE) * TILE - player.w - 0.01;
      player.vx = 0;
    }
  } else if (player.vx < 0) {
    if (isSolidAtPixel(player.x, player.y + 2) || isSolidAtPixel(player.x, player.y + player.h - 2)) {
      player.x = Math.floor(player.x / TILE + 1) * TILE + 0.01;
      player.vx = 0;
    }
  }

  player.y += player.vy;
  player.onGround = false;
  if (player.vy > 0) {
    if (isSolidAtPixel(player.x + 2, player.y + player.h) || isSolidAtPixel(player.x + player.w - 2, player.y + player.h)) {
      player.y = Math.floor((player.y + player.h) / TILE) * TILE - player.h - 0.01;
      player.vy = 0;
      player.onGround = true;
    }
  } else if (player.vy < 0) {
    if (isSolidAtPixel(player.x + 2, player.y) || isSolidAtPixel(player.x + player.w - 2, player.y)) {
      player.y = Math.floor(player.y / TILE + 1) * TILE + 0.01;
      player.vy = 0;
    }
  }
}

function update() {
  const accel = 0.5;
  if (keys.has('a')) player.vx -= accel;
  if (keys.has('d')) player.vx += accel;
  player.vx *= 0.82;
  player.vx = Math.max(-5, Math.min(5, player.vx));

  if (keys.has(' ') && player.onGround) {
    player.vy = -9;
    player.onGround = false;
  }

  moveAndCollide();

  cameraX += ((player.x + player.w / 2) - canvas.width / 2 - cameraX) * 0.1;
  cameraY += ((player.y + player.h / 2) - canvas.height / 2 - cameraY) * 0.1;

  hud.textContent = `Tile: ${tileNames[player.selectedTile]} | Inventory D/G/S: ${player.inventory[1]}/${player.inventory[2]}/${player.inventory[3]}`;
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const startX = Math.max(0, Math.floor(cameraX / TILE));
  const endX = Math.min(WORLD_W, startX + Math.ceil(canvas.width / TILE) + 2);
  const startY = Math.max(0, Math.floor(cameraY / TILE));
  const endY = Math.min(WORLD_H, startY + Math.ceil(canvas.height / TILE) + 2);

  for (let y = startY; y < endY; y++) {
    for (let x = startX; x < endX; x++) {
      const t = world[y][x];
      if (t !== Tile.AIR) {
        ctx.fillStyle = tileColors[t];
        ctx.fillRect(x * TILE - cameraX, y * TILE - cameraY, TILE, TILE);
      }
    }
  }

  ctx.fillStyle = '#f5d7b2';
  ctx.fillRect(player.x - cameraX, player.y - cameraY, player.w, player.h);
}

canvas.addEventListener('contextmenu', e => e.preventDefault());
canvas.addEventListener('mousedown', e => {
  const worldX = e.clientX + cameraX;
  const worldY = e.clientY + cameraY;
  const tx = toTile(worldX);
  const ty = toTile(worldY);
  if (tx < 0 || ty < 0 || tx >= WORLD_W || ty >= WORLD_H) return;

  const px0 = player.x, py0 = player.y, px1 = player.x + player.w, py1 = player.y + player.h;
  const blockX0 = tx * TILE, blockY0 = ty * TILE, blockX1 = blockX0 + TILE, blockY1 = blockY0 + TILE;
  const intersectsPlayer = !(px1 <= blockX0 || px0 >= blockX1 || py1 <= blockY0 || py0 >= blockY1);

  if (e.button === 0) {
    const existing = world[ty][tx];
    if (existing !== Tile.AIR) {
      world[ty][tx] = Tile.AIR;
      player.inventory[existing] = (player.inventory[existing] || 0) + 1;
    }
  } else if (e.button === 2) {
    if (!intersectsPlayer && world[ty][tx] === Tile.AIR && (player.inventory[player.selectedTile] || 0) > 0) {
      world[ty][tx] = player.selectedTile;
      player.inventory[player.selectedTile] -= 1;
    }
  }
});

function loop() {
  update();
  draw();
  requestAnimationFrame(loop);
}
loop();
