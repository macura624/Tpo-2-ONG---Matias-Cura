

const enlacesInternos = document.querySelectorAll('a[href^="#"]');

enlacesInternos.forEach(function (enlace) {
  enlace.addEventListener("click", function (evento) {
    evento.preventDefault();

    const destino = enlace.getAttribute("href");

    const seccion = document.querySelector(destino);

    if (seccion) {
      seccion.scrollIntoView({ behavior: "smooth" });
    }
  });
});



const barra = document.getElementById("barra-nav");

window.addEventListener("scroll", function () {
  if (window.scrollY > 80) {
    barra.classList.add("barra-compacta");
  } else {
    barra.classList.remove("barra-compacta");
  }
});




const formularioContacto = document.querySelector(".formulario");

if (formularioContacto) {
  formularioContacto.addEventListener("submit", function (evento) {
    // Sin esto, el navegador recarga la página al enviar
    evento.preventDefault();

    formularioContacto.innerHTML = `
      <div class="mensaje-ok">
        <h3>¡Gracias por escribirnos! 🪶</h3>
        <p>Recibimos tu mensaje y te vamos a responder a la brevedad.</p>
      </div>
    `;
  });
}

const botonMenu = document.getElementById("hamburguesa");
const menu = document.getElementById("menu");

if (botonMenu && menu) {
  botonMenu.addEventListener("click", function () {
    menu.classList.toggle("abierto");
  });

  menu.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      menu.classList.remove("abierto");
    });
  });
}



const slides = document.querySelectorAll(".slides img");
let actual = 0; // índice de la imagen que se está mostrando

function mostrarSlide(indice) {
  slides.forEach(function (imagen) {
    imagen.classList.remove("active");
  });
  slides[indice].classList.add("active");
}

function siguiente() {
  actual = (actual + 1) % slides.length;
  mostrarSlide(actual);
}

function anterior() {
  actual = (actual - 1 + slides.length) % slides.length;
  mostrarSlide(actual);
}

if (slides.length > 0) {
  setInterval(siguiente, 4000);
}
