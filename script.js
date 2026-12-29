document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("Formulario");
    const campos = {
        nombre: "tdNombre",
        apellido: "tdApellido",
        email: "tdEmail",
        telefono: "tdTelefono",
        edad: "tdEdad",
        direccion: "tdDireccion",
        provincia: "tdProvincia",
        codigoPostal: "tdCodigoPostal",
    };

    // Verifica datos que necesitan reglas adicionales a las restricciones HTML.
    const validators = {
        edad: (value) => {
            if (value === "") return false;
            const edad = Number(value);
            return Number.isInteger(edad) && edad >= 16 && edad <= 120;
        },
    };

    // Mantiene la tabla sincronizada con cada campo mientras se escribe.
    function actualizarCampo(id, mostrarError = false) {
        const campo = document.getElementById(id);
        const celda = document.getElementById(campos[id]);
        if (!campo || !celda) return;

        const valor = campo.value.trim();
        const edadValida = id !== "edad" || validators.edad(valor);

        if (id === "edad") {
            const mensajeEdad = "La edad debe ser un número entero entre 16 y 120.";
            const errorEdad = document.getElementById("edadError");

            campo.setCustomValidity(edadValida ? "" : mensajeEdad);
            campo.setAttribute("aria-invalid", String(!edadValida && mostrarError));
            campo.classList.toggle("error", !edadValida && mostrarError);
            if (errorEdad) errorEdad.hidden = edadValida || !mostrarError;
        }

        // No muestra una edad inválida como aceptada en la tabla.
        celda.textContent = edadValida ? valor : "—";
    }

    Object.keys(campos).forEach((id) => {
        const campo = document.getElementById(id);
        if (!campo) return;
        campo.addEventListener("input", () => actualizarCampo(id, true));
        campo.addEventListener("change", () => actualizarCampo(id, true));
        campo.addEventListener("blur", () => actualizarCampo(id, true));
        actualizarCampo(id);
    });

    // Muestra en la tabla el método seleccionado, incluido el predeterminado.
    const celdaMetodo = document.getElementById("tdMetodo");
    const metodos = document.querySelectorAll("input[name='metodo']");
    function actualizarMetodo() {
        const seleccionado = document.querySelector("input[name='metodo']:checked");
        if (celdaMetodo) celdaMetodo.textContent = seleccionado ? seleccionado.value : "";
    }
    metodos.forEach((metodo) => metodo.addEventListener("change", actualizarMetodo));
    actualizarMetodo();

    // Muestra todas las casillas marcadas, incluido Alertas al cargar.
    const celdaSuscripcion = document.getElementById("tdSuscripcion");
    const suscripciones = document.querySelectorAll("input[name='suscripcion']");
    function actualizarSuscripciones() {
        const seleccionadas = Array.from(
            document.querySelectorAll("input[name='suscripcion']:checked")
        ).map((suscripcion) => suscripcion.value);
        if (celdaSuscripcion) celdaSuscripcion.textContent = seleccionadas.join(", ");
    }
    suscripciones.forEach((suscripcion) => {
        suscripcion.addEventListener("change", actualizarSuscripciones);
    });
    actualizarSuscripciones();

    // Confirma y valida el formulario al presionar Cargar; los cambios ya son en vivo.
    const btnCargar = document.getElementById("btnCargar");
    if (btnCargar && form) {
        btnCargar.addEventListener("click", () => {
            Object.keys(campos).forEach((id) => actualizarCampo(id, true));
            actualizarMetodo();
            actualizarSuscripciones();
            if (!form.checkValidity()) form.reportValidity();
        });
    }

    // Oculta la ayuda del teléfono mientras se escribe y la restaura al salir.
    const telefono = document.getElementById("telefono");
    if (telefono) {
        const ayudaTelefono = telefono.placeholder;
        telefono.addEventListener("focus", () => {
            telefono.placeholder = "";
        });
        telefono.addEventListener("blur", () => {
            telefono.placeholder = ayudaTelefono;
        });
    }

    // Alterna la visibilidad del CV ampliado en la página Acerca de mí.
    const btnLeerMas = document.getElementById("btnLeerMas");
    const cvCompleto = document.getElementById("cvCompleto");
    if (btnLeerMas && cvCompleto) {
        btnLeerMas.addEventListener("click", () => {
            const visible = cvCompleto.style.display === "block";
            cvCompleto.style.display = visible ? "none" : "block";
            btnLeerMas.textContent = visible ? "Leer más" : "Leer menos";
        });
    }
});
