// Draws image.png and makes it chase the mouse cursor.

let sprite;

let x, y;          // current position (centre of the sprite)
let vx = 0, vy = 0; // current velocity
let facing = 1;     // 1 = facing right, -1 = flipped

const EASE = 0.06;   // how hard the sprite is pulled toward the mouse
const DRAG = 0.88;   // velocity damping, gives the glide/overshoot
const SIZE = 220;    // drawn height in pixels

function preload() {
  sprite = loadImage('image.png');
}

function setup() {
  createCanvas(windowWidth, windowHeight);
  imageMode(CENTER);
  x = width / 2;
  y = height / 2;
}

function draw() {
  background('#1b1d22');

  // Steer toward the cursor, then let drag smooth it out.
  vx = (vx + (mouseX - x) * EASE) * DRAG;
  vy = (vy + (mouseY - y) * EASE) * DRAG;
  x += vx;
  y += vy;

  // Only flip once the sprite is clearly moving sideways, so it
  // doesn't flicker while hovering in place.
  if (abs(vx) > 0.4) facing = vx > 0 ? 1 : -1;

  const w = SIZE * (sprite.width / sprite.height);
  const h = SIZE;

  drawShadow(w);

  push();
  translate(x, y);
  // Lean into the movement and add a gentle idle bob.
  rotate(constrain(vx, -14, 14) * 0.012);
  translate(0, sin(frameCount * 0.08) * 4);
  scale(facing, 1);
  image(sprite, 0, 0, w, h);
  pop();
}

function drawShadow(w) {
  noStroke();
  fill(0, 60);
  ellipse(x, y + SIZE * 0.46, w * 0.45, SIZE * 0.07);
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
