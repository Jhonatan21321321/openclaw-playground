/**
 * Minimalist Pac-Man Game - Jhonatan e Beatriz
 * OpenClaw Playground
 */

const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
const scoreEl = document.getElementById('score');
const livesEl = document.getElementById('lives');
const restartBtn = document.getElementById('restart-btn');

const tileSize = 20;
const map = [
  [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
  [1,2,2,2,2,2,2,2,2,1,1,2,2,2,2,2,2,2,2,1],
  [1,2,1,1,2,1,1,1,2,1,1,2,1,1,1,2,1,1,2,1],
  [1,2,1,1,2,1,1,1,2,1,1,2,1,1,1,2,1,1,2,1],
  [1,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,1],
  [1,2,1,1,2,1,2,1,1,1,1,1,1,2,1,2,1,1,2,1],
  [1,2,2,2,2,1,2,2,2,1,1,2,2,2,1,2,2,2,2,1],
  [1,1,1,1,2,1,1,1,0,1,1,0,1,1,1,2,1,1,1,1],
  [0,0,0,1,2,1,0,0,0,0,0,0,0,0,1,2,1,0,0,0],
  [1,1,1,1,2,1,0,1,1,0,0,1,1,0,1,2,1,1,1,1],
  [0,0,0,0,2,0,0,1,0,0,0,0,1,0,0,2,0,0,0,0],
  [1,1,1,1,2,1,0,1,1,1,1,1,1,0,1,2,1,1,1,1],
  [0,0,0,1,2,1,0,0,0,0,0,0,0,0,1,2,1,0,0,0],
  [1,1,1,1,2,1,2,1,1,1,1,1,1,2,1,2,1,1,1,1],
  [1,2,2,2,2,2,2,2,2,1,1,2,2,2,2,2,2,2,2,1],
  [1,2,1,1,2,1,1,1,2,1,1,2,1,1,1,2,1,1,2,1],
  [1,2,2,1,2,2,2,2,2,0,0,2,2,2,2,1,2,2,2,1],
  [1,1,2,1,2,1,2,1,1,1,1,1,1,2,1,2,1,2,1,1],
  [1,2,2,2,2,1,2,2,2,1,1,2,2,2,1,2,2,2,2,1],
  [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]
];

let board = [];
let score = 0;
let lives = 3;
let gameOver = false;
let gameWon = false;

let pacman = {
  x: 9,
  y: 16,
  dx: 0,
  dy: 0,
  nextDx: 0,
  nextDy: 0,
  mouthAngle: 0.2,
  mouthSpeed: 0.02
};

let ghost = {
  x: 9,
  y: 9,
  dx: 0,
  dy: -1,
  color: '#ff3366'
};

function initGame() {
  board = JSON.parse(JSON.stringify(map));
  score = 0;
  lives = 3;
  gameOver = false;
  gameWon = false;
  pacman.x = 9;
  pacman.y = 16;
  pacman.dx = 0;
  pacman.dy = 0;
  pacman.nextDx = 0;
  pacman.nextDy = 0;
  ghost.x = 9;
  ghost.y = 9;
  restartBtn.style.display = 'none';
  updateUI();
}

function updateUI() {
  scoreEl.textContent = score;
  livesEl.textContent = lives;
}

window.addEventListener('keydown', e => {
  switch(e.key) {
    case 'ArrowUp':
      pacman.nextDx = 0; pacman.nextDy = -1; e.preventDefault(); break;
    case 'ArrowDown':
      pacman.nextDx = 0; pacman.nextDy = 1; e.preventDefault(); break;
    case 'ArrowLeft':
      pacman.nextDx = -1; pacman.nextDy = 0; e.preventDefault(); break;
    case 'ArrowRight':
      pacman.nextDx = 1; pacman.nextDy = 0; e.preventDefault(); break;
  }
});

restartBtn.addEventListener('click', initGame);

function isValidMove(x, y, dx, dy) {
  let newX = x + dx;
  let newY = y + dy;
  if (newX < 0 || newX >= 20) return true; // Tunnel wrap
  if (newY < 0 || newY >= 20) return false;
  return board[newY][newX] !== 1;
}

let frameCount = 0;

function update() {
  if (gameOver || gameWon) return;

  frameCount++;

  // Try changing direction if possible
  if (isValidMove(pacman.x, pacman.y, pacman.nextDx, pacman.nextDy)) {
    pacman.dx = pacman.nextDx;
    pacman.dy = pacman.nextDy;
  }

  // Move pacman every few frames for grid alignment
  if (frameCount % 8 === 0) {
    if (isValidMove(pacman.x, pacman.y, pacman.dx, pacman.dy)) {
      pacman.x += pacman.dx;
      pacman.y += pacman.dy;

      // Wrap around tunnel
      if (pacman.x < 0) pacman.x = 19;
      else if (pacman.x > 19) pacman.x = 0;

      // Eat dot
      if (board[pacman.y][pacman.x] === 2) {
        board[pacman.y][pacman.x] = 0;
        score += 10;
        updateUI();

        // Check win
        let dotsLeft = 0;
        for (let r = 0; r < 20; r++) {
          for (let c = 0; c < 20; c++) {
            if (board[r][c] === 2) dotsLeft++;
          }
        }
        if (dotsLeft === 0) {
          gameWon = true;
          gameOver = true;
          restartBtn.style.display = 'inline-block';
        }
      }
    }

    // Move ghost
    if (frameCount % 16 === 0) {
      let directions = [
        {dx: 0, dy: -1},
        {dx: 0, dy: 1},
        {dx: -1, dy: 0},
        {dx: 1, dy: 0}
      ];
      let validDirs = directions.filter(d => isValidMove(ghost.x, ghost.y, d.dx, d.dy));
      if (validDirs.length > 0) {
        // Simple AI: pick direction closest to pacman or random
        let chosen = validDirs[Math.floor(Math.random() * validDirs.length)];
        ghost.dx = chosen.dx;
        ghost.dy = chosen.dy;
      }
      ghost.x += ghost.dx;
      ghost.y += ghost.dy;
      if (ghost.x < 0) ghost.x = 19;
      else if (ghost.x > 19) ghost.x = 0;
    }

    // Collision check
    if (pacman.x === ghost.x && pacman.y === ghost.y) {
      lives--;
      updateUI();
      if (lives <= 0) {
        gameOver = true;
        restartBtn.style.display = 'inline-block';
      } else {
        pacman.x = 9;
        pacman.y = 16;
        pacman.dx = 0;
        pacman.dy = 0;
        ghost.x = 9;
        ghost.y = 9;
      }
    }
  }

  // Mouth animation
  pacman.mouthAngle += pacman.mouthSpeed;
  if (pacman.mouthAngle > 0.4 || pacman.mouthAngle < 0.05) {
    pacman.mouthSpeed = -pacman.mouthSpeed;
  }
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Draw board
  for (let r = 0; r < 20; r++) {
    for (let c = 0; c < 20; c++) {
      if (board[r][c] === 1) {
        ctx.fillStyle = '#2b1810';
        ctx.fillRect(c * tileSize, r * tileSize, tileSize, tileSize);
        ctx.strokeStyle = '#ffb703';
        ctx.lineWidth = 1;
        ctx.strokeRect(c * tileSize, r * tileSize, tileSize, tileSize);
      } else if (board[r][c] === 2) {
        ctx.fillStyle = '#ffeedd';
        ctx.beginPath();
        ctx.arc(c * tileSize + tileSize/2, r * tileSize + tileSize/2, 3, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  // Draw Pacman
  ctx.fillStyle = '#ffb703';
  ctx.beginPath();
  let px = pacman.x * tileSize + tileSize/2;
  let py = pacman.y * tileSize + tileSize/2;
  let angle = 0;
  if (pacman.dx === 1) angle = 0;
  else if (pacman.dx === -1) angle = Math.PI;
  else if (pacman.dy === 1) angle = Math.PI / 2;
  else if (pacman.dy === -1) angle = Math.PI * 1.5;

  ctx.arc(px, py, tileSize/2 - 2, angle + pacman.mouthAngle, angle + Math.PI * 2 - pacman.mouthAngle);
  ctx.lineTo(px, py);
  ctx.fill();

  // Draw Ghost
  ctx.fillStyle = ghost.color;
  ctx.beginPath();
  let gx = ghost.x * tileSize + tileSize/2;
  let gy = ghost.y * tileSize + tileSize/2;
  ctx.arc(gx, gy - 2, tileSize/2 - 2, Math.PI, 0, false);
  ctx.lineTo(gx + tileSize/2 - 2, gy + tileSize/2);
  ctx.lineTo(gx - tileSize/2 + 2, gy + tileSize/2);
  ctx.closePath();
  ctx.fill();

  // Draw Game Over / Win message
  if (gameOver) {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.8)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = gameWon ? '#00ff88' : '#ff3366';
    ctx.font = 'bold 24px Orbitron';
    ctx.textAlign = 'center';
    ctx.fillText(gameWon ? 'VOCÊ VENCEU!' : 'GAME OVER', canvas.width/2, canvas.height/2 - 10);
  }
}

function loop() {
  update();
  draw();
  requestAnimationFrame(loop);
}

initGame();
loop();
