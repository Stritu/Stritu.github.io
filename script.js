// Retícula provincial del hero: 13 columnas x 4 filas = 52 provincias.
// El patrón es fijo (no aleatorio) para que el diseño sea estable entre cargas.
const PATTERN = [
  0, 0, 1, 0, 0, 0, 1, 0, 2, 1, 0, 0, 0,
  0, 1, 1, 1, 0, 0, 0, 1, 2, 2, 1, 0, 0,
  1, 1, 2, 1, 0, 1, 0, 0, 1, 2, 1, 1, 0,
  0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 0
];

const grid = document.getElementById("province-grid");

if (grid) {
  const fragment = document.createDocumentFragment();

  PATTERN.forEach((level, index) => {
    const cell = document.createElement("span");
    cell.className = "cell";
    if (level === 1) cell.classList.add("cell--mid");
    if (level === 2) cell.classList.add("cell--high");
    cell.style.setProperty("--i", String(index));
    fragment.appendChild(cell);
  });

  grid.appendChild(fragment);
}

// Activa la secuencia de entrada. El script se carga al final del body,
// así que el DOM ya está listo y no dependemos de requestAnimationFrame.
document.body.classList.add("is-ready");
