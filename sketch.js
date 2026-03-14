const FPS = 60;
const LOOP_SECONDS = 8;
const TOTAL = FPS * LOOP_SECONDS;
const N = 24;
const jelly = [];

function setup() {
  createCanvas(900, 900);
  frameRate(FPS);
  noFill();
  for (let i = 0; i < N; i++) jelly.push(makeJelly());
}

function draw() {
  const t = (frameCount % TOTAL) / TOTAL;
  background(10, 20, 46);
  drawNebula(t);
  jelly.sort((a, b) => a.depth - b.depth);
  for (const j of jelly) drawJelly(j, t);
}

function drawNebula(t) {
  noStroke();
  for (let i = 0; i < 8; i++) {
    const x = width * (0.1 + i * 0.11);
    const y = height * 0.3 + sin(TWO_PI * (t + i * 0.1)) * 70;
    fill(80, 100, 180, 16);
    circle(x, y, 260);
  }
}

function makeJelly() {
  return {
    depth: random(),
    xBase: random(width * 0.08, width * 0.92),
    xPhase: random(),
    yPhase: random(),
    driftCycles: random([1, 2, 3]),
    riseCycles: random([1, 2]),
    bell: random(34, 84),
    tentacles: floor(random(6, 12))
  };
}

function drawJelly(j, t) {
  const x = j.xBase + 44 * sin(TWO_PI * (t * j.driftCycles + j.xPhase));
  const rise = (t + j.yPhase) % 1;
  const y = height + 120 - rise * (height + 240);
  const pulse = 0.8 + 0.2 * sin(TWO_PI * (t * j.riseCycles + j.xPhase));
  const s = lerp(0.5, 1.3, j.depth);

  push();
  translate(x, y);
  scale(s);

  stroke(170, 210, 255, 170);
  strokeWeight(2);
  fill(120, 160, 240, 40);
  arc(0, 0, j.bell, j.bell * 0.8 * pulse, PI, TWO_PI);

  for (let i = 0; i < j.tentacles; i++) {
    const tx = map(i, 0, j.tentacles - 1, -j.bell * 0.35, j.bell * 0.35);
    const w = 22 * sin(TWO_PI * (t * 2 + i * 0.12 + j.xPhase));
    const len = j.bell * (1.2 + (i % 3) * 0.5);
    noFill();
    bezier(tx, 2, tx + w * 0.2, len * 0.3, tx + w, len * 0.7, tx + w * 0.6, len);
  }
  pop();
}
