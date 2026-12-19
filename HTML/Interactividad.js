// Fondo dinámico con colores que cambian suavemente con el tiempo
const fondo = document.body;

let tono = 0;

function actualizarFondo() {
  tono = (tono + 0.2) % 360;

  const primerColor = `hsl(${tono}, 70%, 55%)`;
  const segundoColor = `hsl(${(tono + 80) % 360}, 70%, 45%)`;

  fondo.style.background = `linear-gradient(135deg, ${primerColor}, ${segundoColor})`;
  fondo.style.backgroundAttachment = "fixed";

  requestAnimationFrame(actualizarFondo);
}

actualizarFondo();