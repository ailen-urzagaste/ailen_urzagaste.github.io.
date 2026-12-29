// Compara las elecciones y actualiza los resultados visibles del juego.
function jugar(eleccionUsuario) {
    const opciones = ["piedra", "papel", "tijera"];

    // Math.random elige un índice válido de la lista para simular la jugada de la PC.
    const indiceAleatorio = Math.floor(Math.random() * opciones.length);
    const eleccionPc = opciones[indiceAleatorio];

    document.getElementById("eleccion-usuario").textContent =
        "Tú: " + eleccionUsuario.toUpperCase();
    document.getElementById("eleccion-pc").textContent =
        "Computadora: " + eleccionPc.toUpperCase();

    // Primero se detecta el empate; luego se evalúan las tres combinaciones ganadoras.
    let resultado;
    if (eleccionUsuario === eleccionPc) {
        resultado = "¡Empate!";
    } else if (
        (eleccionUsuario === "piedra" && eleccionPc === "tijera") ||
        (eleccionUsuario === "papel" && eleccionPc === "piedra") ||
        (eleccionUsuario === "tijera" && eleccionPc === "papel")
    ) {
        resultado = "¡Ganaste!";
    } else {
        resultado = "Perdiste.";
    }

    document.getElementById("resultado").textContent = resultado;
}

// Asocia cada botón con la función de juego mediante JavaScript no intrusivo.
document.querySelectorAll("[data-eleccion]").forEach((boton) => {
    boton.addEventListener("click", () => jugar(boton.dataset.eleccion));
});
