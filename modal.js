
const fondoModal = document.createElement("div");
fondoModal.classList.add("fondo-modal");

fondoModal.innerHTML = `
  <div class="ventana-modal">
    <button class="cerrar" onclick="cerrarModal()">✕</button>

    <div id="form-donacion">
      <h2>Sumate al rescate</h2>
      <p class="intro-modal">Tu donación nos permite seguir rescatando y devolviendo animales a su hogar.</p>

      <form id="form-donar">
        <div class="grupo">
          <label>Nombre</label>
          <input type="text" placeholder="Tu nombre" required>
        </div>

        <div class="grupo">
          <label>Email</label>
          <input type="email" placeholder="tu@email.com" required>
        </div>

        <div class="grupo">
          <label>Monto a donar</label>
          <select id="monto-modal" required>
            <option value="" disabled selected>Elegí un monto</option>
            <option value="2000">$2.000</option>
            <option value="5000">$5.000</option>
            <option value="15000">$15.000</option>
            <option value="50000">$50.000</option>
          </select>
          <p id="detalle-monto" class="detalle-monto"></p>
        </div>

        <button type="submit" class="boton-modal">Donar ahora</button>
      </form>
    </div>

    <div id="gracias-donacion" class="gracias-modal oculto">
      <h2>¡Gracias por tu donación! 🪶</h2>
      <p>Tu aporte nos permite seguir devolviendo animales a la naturaleza.</p>
      <button class="boton-modal" onclick="cerrarModal()">Volver</button>
    </div>
  </div>
`;

document.body.appendChild(fondoModal);


const descripciones = {
  "2000": "Cubre las curaciones de un animal recién rescatado.",
  "5000": "Alimento y vitaminas durante su recuperación.",
  "15000": "Cubre un rescate en ruta y los estudios veterinarios.",
  "50000": "Una cirugía completa para un animal accidentado."
};

const selectMonto = document.getElementById("monto-modal");
const detalleMonto = document.getElementById("detalle-monto");

// Cuando cambia el select, mostramos la descripción correspondiente
selectMonto.addEventListener("change", function () {
  detalleMonto.textContent = descripciones[this.value] || "";
});



function abrirModal() {
  fondoModal.classList.add("abierto");
  document.body.style.overflow = "hidden"; // freno el scroll del fondo

  document.getElementById("form-donacion").classList.remove("oculto");
  document.getElementById("gracias-donacion").classList.add("oculto");
  document.getElementById("form-donar").reset();
  detalleMonto.textContent = "";
}

function cerrarModal() {
  fondoModal.classList.remove("abierto");
  document.body.style.overflow = ""; // devuelvo el scroll
}

fondoModal.addEventListener("click", function (evento) {
  if (evento.target === fondoModal) {
    cerrarModal();
  }
});



const formDonar = document.getElementById("form-donar");

formDonar.addEventListener("submit", function (evento) {
  evento.preventDefault(); // evito que se recargue la página

  document.getElementById("form-donacion").classList.add("oculto");
  document.getElementById("gracias-donacion").classList.remove("oculto");
});



const montoCalc = document.getElementById("monto-calc");
const resultadoCalc = document.getElementById("resultado-calc");
const COSTO_DIA = 1500; // cuánto cuesta, en promedio, un día de alimento y cuidados

function calcularImpacto() {
  const monto = Number(montoCalc.value);

  if (!monto || monto <= 0) {
    resultadoCalc.textContent = "Ingresá un monto para ver tu impacto.";
    return;
  }

  const dias = Math.max(1, Math.floor(monto / COSTO_DIA));
  const plural = dias === 1 ? "día" : "días";

  resultadoCalc.textContent =
    `Con $${monto.toLocaleString("es-AR")} cubrís ≈ ${dias} ${plural} de alimento y cuidados para un animal rescatado 🐾`;
}

montoCalc.addEventListener("input", calcularImpacto);
calcularImpacto();
