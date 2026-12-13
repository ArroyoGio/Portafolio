
// =========================================
// SARLUNI — PORTAFOLIO
// Datos y funciones de la página
// =========================================


// 1. PROYECTOS

const proyectos = [
  {
    titulo: "Mecha Controln't",
    descripcion: "Juego de combate y acción.",
    etiqueta: "Fighting",
    imagen: "img/mecha-controlnt.jpg",
    enlace: "https://anthonycrimson.itch.io/mecha-controlnt"
  },
  {
    titulo: "Crisis VR",
    descripcion: "Simulador VR para Meta Quest 3 que recrea situaciones de crisis y registra decisiones relacionadas con la autorregulación, adaptabilidad y trabajo en equipo.",
    etiqueta: "VR / Simulación",
    imagen: "img/crisisVR.jpg",
    enlace: "https://github.com/ArroyoGio/CrisisVR"
  },
  {
    titulo: "Trust Me, It's Delicious!",
    descripcion: "Novela visual de citas y cocina.",
    etiqueta: "Visual Novel",
    imagen: "img/trust-me.jpg",
    enlace: "https://vectorframesteam.itch.io/trust-me-its-delicious"
  },
  {
    titulo: "Bemanabo",
    descripcion: "Juego de rompecabezas.",
    etiqueta: "Puzzle",
    imagen: "img/bemanabo.jpg",
    enlace: "https://vectorframesteam.itch.io/bemanabo"
  },
  {
    titulo: "Banana Boom",
    descripcion: "Juego de acción para dos jugadores en modo local.",
    etiqueta: "Acción",
    imagen: "img/bananaBoom.jpg",
    enlace: "https://github.com/josue-mc04/Banana_Boom-0.1.git"
  },
  {
    titulo: "Simulador de Helicóptero",
    descripcion: "Simulador de vuelo donde puedes explorar y experimentar la navegación aérea.",
    etiqueta: "Simulación",
    imagen: "img/Helicopter.jpg",
    enlace: "https://github.com/victorcollazosisnull/SeriousGame-TF.git"
  },
  {
    titulo: "Treat or Trouble",
    descripcion: "Te reencarnas en un niño que busca dulces por el vecindario.",
    etiqueta: "Minijuegos",
    imagen: "img/treatOrTrouble.jpg",
    enlace: "https://josue-mc04.itch.io/treat-or-trouble"
  }
];


// 2. MOSTRAR PROYECTOS

const cards = document.getElementById("cards");

if (cards) {
  proyectos.forEach(proyecto => {

    const tarjeta = document.createElement("article");
    tarjeta.className = "card";

    tarjeta.innerHTML = `
      <div class="thumb">
        <span aria-hidden="true">🎮</span>
      </div>

      <div class="card-body">
        <h3></h3>
        <p></p>

        <div class="card-foot">
          <span class="tag"></span>

          <a class="go" target="_blank" rel="noopener">
            ↗
          </a>
        </div>
      </div>
    `;

    tarjeta.querySelector("h3").textContent = proyecto.titulo;
    tarjeta.querySelector("p").textContent = proyecto.descripcion;
    tarjeta.querySelector(".tag").textContent = proyecto.etiqueta;

    const enlace = tarjeta.querySelector(".go");
    enlace.href = proyecto.enlace;
    enlace.setAttribute(
      "aria-label",
      `Ver proyecto ${proyecto.titulo}`
    );

    const imagen = new Image();

    imagen.alt = `Imagen del proyecto ${proyecto.titulo}`;

    imagen.onload = () => {
      const contenedor = tarjeta.querySelector(".thumb");
      contenedor.innerHTML = "";
      contenedor.appendChild(imagen);
    };

    imagen.onerror = () => {
      console.warn(
        `No se pudo cargar la imagen: ${proyecto.imagen}`
      );
    };

    imagen.src = proyecto.imagen;

    cards.appendChild(tarjeta);
  });
}


// 3. MENÚ DE NAVEGACIÓN PARA MÓVILES

const btn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

if (btn && nav) {

  btn.addEventListener("click", () => {

    const abierto = nav.classList.toggle("open");

    btn.setAttribute("aria-expanded", abierto);

  });

  nav.addEventListener("click", evento => {

    if (evento.target.closest("a")) {

      nav.classList.remove("open");

      btn.setAttribute("aria-expanded", "false");

    }

  });

}


// 4. MARCAR LA SECCIÓN ACTIVA EN EL MENÚ

if (nav) {

  const links = [...nav.querySelectorAll("a")];

  const secciones = links
    .map(link => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window) {

    const observador = new IntersectionObserver(
      entradas => {

        entradas.forEach(entrada => {

          if (entrada.isIntersecting) {

            links.forEach(link => {

              link.classList.toggle(
                "active",
                link.getAttribute("href") ===
                `#${entrada.target.id}`
              );

            });

          }

        });

      },
      {
        rootMargin: "-35% 0px -55% 0px"
      }
    );

    secciones.forEach(seccion => {
      observador.observe(seccion);
    });

  }

}


// 5. AÑO AUTOMÁTICO DEL PIE DE PÁGINA

const year = document.getElementById("year");

if (year) {
  year.textContent = new Date().getFullYear();
}
