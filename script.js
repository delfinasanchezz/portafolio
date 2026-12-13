const screens = [...document.querySelectorAll(".screen")];
const showScreen = (id) => {
  screens.forEach(screen => screen.classList.toggle("active", screen.id === id));
  window.scrollTo({top:0,behavior:"smooth"});
};
const closeLid = document.getElementById("closeLid");
closeLid.addEventListener("click", () => {
  if (closeLid.classList.contains("closed")) return;
  closeLid.classList.add("closed");
  document.querySelector(".photo-wrap").classList.add("reading");
  closeLid.textContent = "LEYENDO DISCO...";
  document.getElementById("introHint").textContent = "EL DISCO ESTÁ GIRANDO...";
  setTimeout(() => showScreen("boot"), 1050);
  setTimeout(() => showScreen("browser"), 3100);
});

const artworks = [
  {title:"Obra 001",technique:"Acrílico sobre lienzo",size:"50 × 70 cm",year:"2026",availability:"Consultar",description:"Contá acá cómo nació esta obra, qué te inspiró y qué materiales o técnicas utilizaste.",tone:"one"},
  {title:"Obra 002",technique:"Técnica mixta",size:"40 × 50 cm",year:"2026",availability:"Consultar",description:"Este espacio está pensado para compartir detalles del proceso creativo y las decisiones detrás de la obra.",tone:"two"},
  {title:"Obra 003",technique:"Óleo sobre lienzo",size:"30 × 40 cm",year:"2025",availability:"Consultar",description:"Podés contar qué ideas exploraste, cuánto tiempo llevó realizarla y cualquier detalle que quieras destacar.",tone:"three"},
  {title:"Obra 004",technique:"Acrílico sobre lienzo",size:"60 × 80 cm",year:"2025",availability:"Consultar",description:"Agregá una breve historia de esta pieza y los detalles que te gustaría que conozca quien la vea.",tone:"four"}
];
let currentArtwork = 0;
const artGrid = document.getElementById("artGrid");
artworks.forEach((art,index) => {
  const button = document.createElement("button");
  button.className = "art-card";
  button.innerHTML = '<span class="art-thumb"><span>IMAGE FILE / 00'+(index+1)+'</span></span><span class="art-name">'+art.title.toUpperCase()+'</span><span class="art-meta">'+art.technique+'</span>';
  button.addEventListener("click", () => openArtwork(index));
  artGrid.appendChild(button);
});
function openArtwork(index) {
  currentArtwork = index;
  const art = artworks[index];
  document.getElementById("detailCode").textContent = "DISC 01 / FILE 00"+(index+1);
  document.getElementById("detailTitle").textContent = art.title;
  document.getElementById("detailTechnique").textContent = art.technique;
  document.getElementById("detailSize").textContent = art.size;
  document.getElementById("detailYear").textContent = art.year;
  document.getElementById("detailAvailability").textContent = art.availability;
  document.getElementById("detailDescription").textContent = art.description;
  const preview = document.getElementById("detailArt");
  preview.className = "detail-art tone-"+art.tone;
  preview.textContent = "PREVIEW / TU CUADRO";
  const colors = ["linear-gradient(135deg,#475b78,#d88f78 48%,#e5c9a9)","linear-gradient(145deg,#303d4e,#bd765e 55%,#e1c8a1)","linear-gradient(125deg,#365e72,#6f9ba0 50%,#e0b17d)","linear-gradient(145deg,#8c6a80,#c98c76 55%,#47566c)"];
  preview.style.background = colors[index];
  showScreen("detail");
}
document.getElementById("nextArt").addEventListener("click", () => openArtwork((currentArtwork+1)%artworks.length));
document.querySelectorAll("[data-back]").forEach(button => button.addEventListener("click", () => showScreen(button.dataset.back)));
const menuItems = [...document.querySelectorAll(".menu-item")];
let selectedMenuIndex = Math.max(0, menuItems.findIndex(item => item.classList.contains("selected")));

function selectMenuItem(index, moveFocus = false) {
  selectedMenuIndex = (index + menuItems.length) % menuItems.length;
  menuItems.forEach((item, i) => {
    item.classList.toggle("selected", i === selectedMenuIndex);
  });
  if (moveFocus) menuItems[selectedMenuIndex].focus();
}

function activateMenuItem(index = selectedMenuIndex) {
  const button = menuItems[index];
  if (!button) return;
  selectMenuItem(index);
  const section = button.dataset.section;
  if (section === "obras") showScreen("library");
  else openSimpleSection(section);
}

menuItems.forEach((button, index) => {
  button.addEventListener("mouseenter", () => selectMenuItem(index));
  button.addEventListener("focus", () => selectMenuItem(index));
  button.addEventListener("click", () => activateMenuItem(index));
});

// Navegación estilo PS2: flechas para moverse y Enter para abrir.
document.addEventListener("keydown", event => {
  if (!document.getElementById("browser").classList.contains("active")) return;

  if (["ArrowUp", "ArrowLeft", "ArrowDown", "ArrowRight"].includes(event.key)) {
    event.preventDefault();
    const direction = (event.key === "ArrowUp" || event.key === "ArrowLeft") ? -1 : 1;
    selectMenuItem(selectedMenuIndex + direction, true);
  } else if (event.key === "Enter" || event.key === " ") {
    if (menuItems.includes(document.activeElement) || document.activeElement === document.body) {
      event.preventDefault();
      activateMenuItem();
    }
  }
});
function openSimpleSection(section) {
  const content = document.getElementById("simpleContent");
  const data = {
    "sobre-mi": {eyebrow:"MEMORY CARD / PROFILE",title:"Sobre mí",body:"<h3>Hola, soy [TU NOMBRE].</h3><p>Este espacio es para presentarte: contá quién sos, cómo empezaste a pintar, qué te inspira y qué lugar ocupa el arte en tu vida.</p><p>También podés sumar una foto tuya o de tu espacio de trabajo.</p>"},
    "logros": {eyebrow:"TROPHY CASE / ACHIEVEMENTS",title:"Logros",body:"<h3>Mi recorrido</h3><p>Acá podemos sumar exposiciones, ferias, reconocimientos, colaboraciones, cursos o proyectos importantes.</p><p>Por ahora este contenido es de ejemplo y lo vamos a completar con tu información.</p>"},
    "contacto": {eyebrow:"SYSTEM SETTINGS / CONTACT",title:"Contacto",body:"<h3>¿Te gustó alguna obra?</h3><p>Si querés consultar por una pintura, encargar una obra o simplemente contactarme, podés escribirme.</p><p><a href='mailto:hola@tucorreo.com'>hola@tucorreo.com</a><br>Instagram: <a href='#'>@tuusuario</a></p>"}
  };
  const item = data[section];
  document.getElementById("simpleEyebrow").textContent = item.eyebrow;
  document.getElementById("simpleTitle").textContent = item.title;
  content.innerHTML = item.body;
  showScreen("simplePage");
}
