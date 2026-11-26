"use strict";

// MENÚ HAMBURGUESA: abre y cierra la navegación en pantallas pequeñas.
const botonMenu = document.getElementById("menu-toggle");
const menuMovil = document.getElementById("menu-movil");

// Esta función sincroniza la visibilidad del menú y sus atributos accesibles.
function cambiarEstadoMenu(abrir) {
  if (!botonMenu || !menuMovil) return;

  menuMovil.classList.toggle("hidden", !abrir);
  botonMenu.setAttribute("aria-expanded", String(abrir));
  botonMenu.setAttribute(
    "aria-label",
    abrir ? "Cerrar menú de navegación" : "Abrir menú de navegación"
  );
}

// Al pulsar el botón, se alterna entre menú abierto y menú cerrado.
if (botonMenu && menuMovil) {
  botonMenu.addEventListener("click", () => {
    const estaAbierto = botonMenu.getAttribute("aria-expanded") === "true";
    cambiarEstadoMenu(!estaAbierto);
  });

  // Al seleccionar una sección, el menú se cierra para mostrar el contenido.
  menuMovil.querySelectorAll('a[href^="#"]').forEach((enlace) => {
    enlace.addEventListener("click", () => cambiarEstadoMenu(false));
  });

  // La tecla Escape también cierra el menú.
  document.addEventListener("keydown", (evento) => {
    if (evento.key === "Escape") {
      cambiarEstadoMenu(false);
    }
  });

  // Cuando volvemos a una pantalla grande, restablecemos el menú móvil.
  window.addEventListener("resize", () => {
    if (window.innerWidth >= 1024) cambiarEstadoMenu(false);
  });
}

// AÑO AUTOMÁTICO: escribe el año actual sin editar manualmente el HTML.
const elementoAnio = document.getElementById("anio-actual");

if (elementoAnio) {
  elementoAnio.textContent = new Date().getFullYear();
}

// BOTÓN VOLVER ARRIBA: aparece después de desplazarse 300 píxeles.
const botonVolverArriba = document.getElementById("volver-arriba");

// Muestra u oculta el botón según la posición vertical de la ventana.
function actualizarBotonVolverArriba() {
  if (!botonVolverArriba) return;

  const mostrar = window.scrollY > 300;
  botonVolverArriba.classList.toggle("hidden", !mostrar);
  botonVolverArriba.classList.toggle("flex", mostrar);
}

if (botonVolverArriba) {
  // Al hacer clic, vuelve al inicio con un desplazamiento suave.
  botonVolverArriba.addEventListener("click", () => {
    const movimientoReducido = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    window.scrollTo({
      top: 0,
      behavior: movimientoReducido ? "auto" : "smooth",
    });
  });

  // Se actualiza al desplazarse y también al cargar la página.
  window.addEventListener("scroll", actualizarBotonVolverArriba, { passive: true });
  actualizarBotonVolverArriba();
}
