// Función para mostrar/ocultar descripciones de párrafos
function toggleDescripcion(id) {
    let desc = document.getElementById(id);
    if (desc.style.display === "none" || desc.style.display === "") {
        desc.style.display = "block"; // Si está oculto, lo muestra
    } else {
        desc.style.display = "none"; // Si está visible, lo oculta
    }
}

// Función para activar/desactivar el modo oscuro
function toggleDarkMode() {
    document.body.classList.toggle("dark-mode");
}

// Función que agrega un nuevo bloque <article> dinámicamente
function agregarElemento() {
    let nuevo = document.createElement("article"); // Crear nuevo contenedor

    // IDs únicos para que no se repitan
    let idDescripcion = "desc-" + Date.now();
    let idFile = "file-" + Date.now();

    // Contenido del nuevo bloque
    nuevo.innerHTML = `
        <h1 contenteditable="true">Nuevo Elemento</h1>
        <p id="${idDescripcion}" contenteditable="true">
            Escribe aquí la descripción...
        </p>
        <!-- Input para subir imagen -->
        <input type="file" id="${idFile}" accept="image/*" onchange="cargarImagen('${idFile}', this)">
        <br><br>
        <!-- Botones para este artículo -->
        <button onclick="toggleDescripcion('${idDescripcion}')">Mostrar/Ocultar</button>
        <button onclick="eliminarEsteElemento(this)">Eliminar</button>
    `;

    // Lo agregamos dentro del div #extra
    document.getElementById("extra").appendChild(nuevo);

    // Actualizamos contador
    actualizarContador();
}

// Función para cargar imagen desde la computadora y mostrarla
function cargarImagen(idFile, input) {
    if (input.files && input.files[0]) {
        let reader = new FileReader();
        reader.onload = function(e) {
            let img = document.createElement("img");
            img.src = e.target.result; // Asignamos la imagen seleccionada
            img.width = 250;
            input.insertAdjacentElement("beforebegin", img); // La ponemos antes del input
        };
        reader.readAsDataURL(input.files[0]); // Lee la imagen como base64
    }
}

// Función para eliminar solo el bloque donde está el botón "Eliminar"
function eliminarEsteElemento(boton) {
    let articulo = boton.closest("article");
    articulo.remove();
    actualizarContador();
}

// Ejemplo de validación con try/catch
function validarNumero() {
    try {
        let input = prompt("Ingresa un número:");
        if (isNaN(input) || input === "") {
            throw "El Paciente no existe en el hospital."; // Forzamos un error si no es número
        }
        alert("El paciente es el numero: " + input);
    } catch (error) {
        alert("Error: " + error);
    }
}

// Contador dinámico: cuenta los artículos y actualiza el texto
function actualizarContador() {
    let total = document.querySelectorAll("article").length;
    document.getElementById("contador").textContent = "Total de Pacientes: " + total;
}

// Al cargar la página, inicializamos el contador
document.addEventListener("DOMContentLoaded", actualizarContador);
