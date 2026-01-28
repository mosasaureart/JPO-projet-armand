let origin = [];
let poly1, poly2;
let square1, square2;

function createSquare(poly) {
  return {
    poly,
    amplitudes: Array.from({ length: 4 }, () => ({
      x: random(1, 270),
      y: random(1, 270),
    })),
    speeds: Array.from({ length: 4 }, () => ({
      x: random(0.001, 0.1),
      y: random(0.001, 0.1),
    })),
    phases: Array.from({ length: 4 }, () => ({
      x: random(TWO_PI),
      y: random(TWO_PI),
    })),
  };
}

function animateSquare(square, pts, t) {
  for (let i = 0; i < 4; i++) {
    pts[i].x +=
      sin(t * square.speeds[i].x + square.phases[i].x) * square.amplitudes[i].x;

    pts[i].y +=
      cos(t * square.speeds[i].y + square.phases[i].y) * square.amplitudes[i].y;
  }
}

function applyPoints(poly, pts) {
  poly.setAttribute("points", pts.map((p) => `${p.x},${p.y}`).join(" "));
}

function setup() {
  noCanvas();
  loop();
  // récupérerle background color
  const body = document.body;

  // Récupération des deux carrés SVG
  const carre1 = document.querySelector(".carré1");
  const carre2 = document.querySelector(".carré2");
  poly1 = document.getElementById("poly1");
  poly2 = document.getElementById("poly2");
  square1 = createSquare(poly1);
  square2 = createSquare(poly2);

  // random des couleurs
  const randomHSL = (Min = 0) =>
    `hsl(${random(360)}, ${random(Min, 100)}%, ${random(Min, 100)}%)`;

  // Texture et position
  // Background color
  body.style.setProperty("--background", randomHSL());

  // Carré 1
  const svg1 = poly1.closest("svg");

  svg1.style.setProperty("--fill", randomHSL());
  svg1.style.setProperty("--stroke", randomHSL());
  svg1.style.setProperty("--strokeWidth", random(1, 100));

  carre1.style.left = `${random(25, 75)}vw`;
  carre1.style.top = `${random(25, 75)}vh`;

  carre1.style.setProperty("--z-index:", random(1, 3));

  carre1.style.zIndex = Math.floor(random(1, 4));

  // Carré 2
  const svg2 = poly2.closest("svg");

  svg2.style.setProperty("--fill", randomHSL());
  svg2.style.setProperty("--stroke", randomHSL());
  svg2.style.setProperty("--strokeWidth", random(1, 100));

  carre2.style.left = `${random(25, 75)}vw`;
  carre2.style.top = `${random(25, 75)}vh`;

  carre2.style.zIndex = Math.floor(random(1, 4));

  // Positions initiales des coins du carré
  origin = [
    { x: 10, y: 10 }, // haut gauche
    { x: 270, y: 10 }, // haut droit
    { x: 270, y: 270 }, // bas droit
    { x: 10, y: 270 }, // bas gauche
  ];
}

function draw() {
  // Temps discret fourni par p5
  let t = frameCount;

  // Copie des positions d'origine (important pour ne pas les altérer)
  let pts1 = origin.map((p) => ({ x: p.x, y: p.y }));
  let pts2 = origin.map((p) => ({ x: p.x, y: p.y }));

  animateSquare(square1, pts1, t);
  animateSquare(square2, pts2, t);

  applyPoints(poly1, pts1);
  applyPoints(poly2, pts2);
}

setInterval(() => {
  location.reload();
}, 30000); // 30 000 ms = 30 secondes
