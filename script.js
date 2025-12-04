// ===========================================
// CONFIGURACIÓN: AGREGA AQUÍ TUS IMÁGENES
// ===========================================

// Escribe los nombres de tus fotos aquí:
// Ejemplo: "foto1.jpg", "mi_amor.png", "nosotros.jpeg"
const imagenes = [
    "foto1.jpg",
    "foto2.jpg",
    "foto3.jpg"
];

// ===========================================
// FUNCIÓN: Crear una foto flotante
// ===========================================

function crearFotoFlotante() {
    const img = document.createElement("img");

    // Selecciona aleatoriamente una foto de la lista
    img.src = imagenes[Math.floor(Math.random() * imagenes.length)];

    // Clase CSS para animación
    img.classList.add("foto-flotante");

    // Posición aleatoria en pantalla
    img.style.left = Math.random() * 90 + "vw";
    img.style.top = Math.random() * 80 + "vh";

    document.body.appendChild(img);

    // Eliminar después de 8 segundos
    setTimeout(() => {
        img.remove();
    }, 8000);
}

// ===========================================
// INICIO: Crear fotos cada cierto tiempo
// ===========================================

// Cada 1.5 segundos aparece una nueva foto
setInterval(crearFotoFlotante, 1500);
