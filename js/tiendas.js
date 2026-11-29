
const direccion = document.getElementById("direccion");
const mapa = document.getElementById("mapa");
const btnBuscar = document.getElementById("btnBuscar");

// Función para buscar una dirección
function buscarDireccion() {

    // Obtener el texto escrito
    let lugar = direccion.value.trim();

    // Verificar que no esté vacío
    if (lugar === "") {
        alert("Ingresa una dirección para buscar");
        return;
    }

    // Crear la dirección para Google Maps
    let lugarBuscado = encodeURIComponent(lugar);

    // Actualizar el mapa
    mapa.src = `https://www.google.com/maps?q=${lugarBuscado}&output=embed`;

}

// Buscar al presionar el botón
btnBuscar.addEventListener("click", buscarDireccion);

// Buscar al presionar Enter
direccion.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        buscarDireccion();
    }

});
