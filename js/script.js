document.addEventListener("DOMContentLoaded", () => {
    const formulario = document.getElementById("formulario-ovni");
    const btnReiniciar = document.getElementById("btn-reiniciar");
    const seccionResultado = document.getElementById("seccion-resultado");
    
    const resPuntaje = document.getElementById("res-puntaje");
    const resClasificacionLista = document.getElementById("res-clasificacion-lista");
    const resMensajeDinamico = document.getElementById("res-mensaje-dinamico");

    // Único listener para el procesamiento y envío de datos
    formulario.addEventListener("submit", (e) => {
        e.preventDefault(); // Evita recarga involuntaria del navegador
        if (validarFormulario()) {
            ejecutarClasificacion();
        }
    });

    // Limpieza de estados y formulario
    btnReiniciar.addEventListener("click", () => {
        formulario.reset();
        limpiarErrores();
        seccionResultado.classList.add("resultado-oculto");
    });

    function validarFormulario() {
        let esValido = true;
        limpiarErrores();

        const nombre = document.getElementById("nombreReporte").value.trim();
        const lugar = document.getElementById("lugarAvistamiento").value.trim();
        const testigos = document.getElementById("cantidadTestigos").value;
        const explicacion = document.getElementById("explicacionCientifica").value;
        const descripcion = document.getElementById("descripcion").value.trim();

        if (nombre === "") {
            document.getElementById("error-nombre").textContent = "Campo requerido.";
            esValido = false;
        }
        if (lugar === "") {
            document.getElementById("error-lugar").textContent = "Campo requerido.";
            esValido = false;
        }
        if (testigos === "" || parseInt(testigos) < 0) {
            document.getElementById("error-testigos").textContent = "Número inválido.";
            esValido = false;
        }
        if (explicacion === "") {
            document.getElementById("error-explicacion").textContent = "Seleccione una opción.";
            esValido = false;
        }
        if (descripcion === "") {
            document.getElementById("error-descripcion").textContent = "Descripción requerida.";
            esValido = false;
        }

        return esValido;
    }

    function ejecutarClasificacion() {
        let puntaje = 0;

        // Suma de criterios fijos definidos por la matriz de evaluación
        if (document.getElementById("tieneVideo").checked) puntaje += 3;
        if (document.getElementById("tieneImagen").checked) puntaje += 2;
        if (document.getElementById("tieneRadar").checked) puntaje += 4;

        const numTestigos = parseInt(document.getElementById("cantidadTestigos").value) || 0;
        if (numTestigos > 3) puntaje += 2;

        const explicacion = document.getElementById("explicacionCientifica").value;
        if (explicacion === "no") puntaje += 3;

        resPuntaje.textContent = puntaje + " pts";

        // Estilos y textos dinámicos correspondientes a los rangos establecidos
        if (puntaje <= 4) {
            resClasificacionLista.innerHTML = '<span style="color: #ff5555; font-weight:bold;">Evidencia Débil</span>';
            resMensajeDinamico.innerHTML = '<span style="color: #ff5555;">Análisis Terminado: Nivel de confiabilidad bajo. El fenómeno cuenta con altas probabilidades de ser descartado o confundido con tecnología convencional.</span>';
        } else if (puntaje <= 8) {
            resClasificacionLista.innerHTML = '<span style="color: #ffad33; font-weight:bold;">Evidencia Moderada</span>';
            resMensajeDinamico.innerHTML = '<span style="color: #ffad33;">Análisis Terminado: Nivel de confiabilidad intermedio. Los registros requieren una verificación técnica profunda en bases de datos locales.</span>';
        } else {
            resClasificacionLista.innerHTML = '<span style="color: #3cf13c; font-weight:bold;">Evidencia Fuerte</span>';
            resMensajeDinamico.innerHTML = '<span style="color: #3cf13c;">¡Alerta de Seguridad Aérea!: Nivel de confiabilidad crítico. El objeto analizado no cuenta con explicaciones físicas conocidas y sus registros concurrentes confirman comportamiento anómalo.</span>';
        }

        seccionResultado.classList.remove("resultado-oculto");
    }

    function limpiarErrores() {
        document.querySelectorAll(".error-mensaje").forEach(err => err.textContent = "");
    }
});