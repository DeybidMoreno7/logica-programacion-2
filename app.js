const formulario = document.getElementById("formulario");
const txtDato = document.getElementById("txtDato");
const mostrarF = document.getElementById("mostrarF");
const mostrarK = document.getElementById("mostrarK");

// Escuchamos el evento submit del formulario
formulario.addEventListener("submit", function(evento) {
    // Evitamos que la página se recargue
    evento.preventDefault();
    let celsius = parseFloat(txtDato.value);
    // No Validamos si es un número válido porque se realizó desde el html (input type="number")

    let fahrenheit = (celsius * 9 / 5) + 32;
    let kelvin = celsius + 273.15;
    mostrarF.textContent = fahrenheit.toFixed(2) + " °F";
    mostrarK.textContent = kelvin.toFixed(2) + " K";
});