const botonFuncionamiento =
    document.getElementById("botonFuncionamiento");

const funcionamiento =
    document.getElementById("funcionamiento");

botonFuncionamiento.addEventListener("click", () => {

    funcionamiento.classList.toggle("oculto");

    if (funcionamiento.classList.contains("oculto")) {

        botonFuncionamiento.textContent =
            "¿Cómo funciona?";

    } else {

        botonFuncionamiento.textContent =
            "Ocultar funcionamiento";

    }

});


const formulario =
    document.getElementById("formulario");

const respuestaFormulario =
    document.getElementById("respuestaFormulario");

formulario.addEventListener("submit", (evento) => {

    evento.preventDefault();

    const nombre =
        document.getElementById("nombre").value;

    respuestaFormulario.textContent =
        `¡Gracias, ${nombre}! Tu propuesta ambiental fue registrada. ♻️`;

    formulario.reset();

});
