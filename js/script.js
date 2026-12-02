// ===== Datos editables =====
const proyectos = [
  { titulo: "Mecha Controln't", descripcion: "Juego de combate y acción.", etiqueta: "Fighting",
    imagen: "img/mecha-controlnt.jpg", enlace: "https://github.com/tu-usuario/mecha-controlnt" },
  { titulo: "Trust Me, It's Delicious!", descripcion: "Novela visual de citas y cocina.", etiqueta: "Visual Novel",
    imagen: "img/trust-me.jpg", enlace: "https://github.com/tu-usuario/trust-me-its-delicious" },
  { titulo: "Bemanabo", descripcion: "Juego de rompecabezas.", etiqueta: "Puzzle",
    imagen: "img/bemanabo.jpg", enlace: "https://github.com/tu-usuario/bemanabo" },
  { titulo: "Proyecto 4",
    descripcion: "Descripción del videojuego.",
    etiqueta: "Acción",
    imagen: "img/proyecto4.jpg",
    enlace: "https://github.com/tu-usuario/proyecto4" },

  { titulo: "Proyecto 5",
    descripcion: "Descripción del videojuego.",
    etiqueta: "Aventura",
    imagen: "img/proyecto5.jpg",
    enlace: "https://github.com/tu-usuario/proyecto5" },

  { titulo: "Proyecto 6",
    descripcion: "Descripción del videojuego.",
    etiqueta: "Puzzle",
    imagen: "img/proyecto6.jpg",
    enlace: "https://github.com/tu-usuario/proyecto6" }
  ];
const tecnologias = ["Unity", "C#", "Blender", "HTML", "CSS", "JavaScript", "Git y GitHub"];

// ===== Tarjetas y tecnologías =====
const cards = document.getElementById("cards");
proyectos.forEach(p => {
  const art = document.createElement("article");
  art.className = "card";
  art.innerHTML = `
    <div class="thumb"><span aria-hidden="true">🎮</span></div>
    <div class="card-body">
      <h3></h3><p></p>
      <div class="card-foot"><span class="tag"></span>
        <a class="go" target="_blank" rel="noopener">→</a></div>
    </div>`;
  art.querySelector("h3").textContent = p.titulo;
  art.querySelector("p").textContent = p.descripcion;
  art.querySelector(".tag").textContent = p.etiqueta;
  const go = art.querySelector(".go");
  go.href = p.enlace;
  go.setAttribute("aria-label", `Ver ${p.titulo} en GitHub`);
  // Muestra la imagen solo si existe; si no, queda el degradado
  const img = new Image();
  img.alt = `Portada de ${p.titulo}`;
  img.onload = () => { const t = art.querySelector(".thumb"); t.innerHTML = ""; t.appendChild(img); };
  img.src = p.imagen;
  cards.appendChild(art);
});
const tech = document.getElementById("tech");
tecnologias.forEach(t => { const li = document.createElement("li"); li.textContent = t; tech.appendChild(li); });

// ===== Cielo estrellado =====
const sky = document.getElementById("sky");
for (let i = 0; i < 70; i++) {
  const s = document.createElement("i");
  const size = Math.random() * 2.5 + 1;
  s.className = "star" + (i % 5 === 0 ? " tw" : "");
  s.style.cssText = `left:${Math.random() * 100}%;top:${Math.random() * 100}%;width:${size}px;height:${size}px;animation-delay:${Math.random() * 4}s`;
  sky.appendChild(s);
}

// ===== Menú móvil =====
const btn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");
btn.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  btn.setAttribute("aria-expanded", open);
});
nav.addEventListener("click", e => { if (e.target.closest("a")) { nav.classList.remove("open"); btn.setAttribute("aria-expanded", false); } });

// ===== Enlace activo según la sección visible =====
const links = [...nav.querySelectorAll("a")];
const targets = links.map(a => document.querySelector(a.getAttribute("href")));
const obs = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (en.isIntersecting) {
      links.forEach(l => l.classList.toggle("active", l.getAttribute("href") === "#" + en.target.id));
    }
  });
}, { rootMargin: "-40% 0px -55% 0px" });
targets.forEach(t => t && obs.observe(t));
// Contacto vive en el footer
document.getElementById("year").textContent = new Date().getFullYear();
