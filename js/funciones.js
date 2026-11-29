/* ==================================
   OCULTAR Y MOSTRAR PRODUCTOS
================================== */

document.querySelectorAll(".btn-ocultar").forEach(function (boton) {
    boton.addEventListener("click", function () {
        const seccion = boton.closest(".seccion-productos");
        if (!seccion) return;

        const productos = seccion.querySelector(".productos");
        const icono = boton.querySelector("i");
        if (!productos) return;

        productos.classList.toggle("oculto");

        if (icono) {
            if (productos.classList.contains("oculto")) {
                icono.classList.replace("fa-chevron-up", "fa-chevron-down");
            } else {
                icono.classList.replace("fa-chevron-down", "fa-chevron-up");
            }
        }
    });
});


/* ==================================
   DESPLAZAMIENTO DE CATEGORÍAS
================================== */

const categorias = document.getElementById("categorias");
const btnCategorias = document.getElementById("btnCategorias");

if (categorias && btnCategorias) {
    const iconoCategoria = btnCategorias.querySelector("i");

    function actualizarFlecha() {
        if (!iconoCategoria) return;

        const maxScroll = Math.max(0, categorias.scrollWidth - categorias.clientWidth);

        if (maxScroll > 5 && categorias.scrollLeft >= maxScroll - 5) {
            iconoCategoria.classList.replace("fa-chevron-right", "fa-chevron-left");
        } else {
            iconoCategoria.classList.replace("fa-chevron-left", "fa-chevron-right");
        }
    }

    btnCategorias.addEventListener("click", function () {
        const maxScroll = Math.max(0, categorias.scrollWidth - categorias.clientWidth);

        if (maxScroll <= 5) return;

        if (categorias.scrollLeft >= maxScroll - 5) {
            categorias.scrollTo({
                left: 0,
                behavior: "smooth"
            });
        } else {
            categorias.scrollBy({
                left: Math.min(categorias.clientWidth * 0.75, maxScroll - categorias.scrollLeft),
                behavior: "smooth"
            });
        }

        actualizarFlecha();
    });

    categorias.addEventListener("scroll", actualizarFlecha);
    window.addEventListener("resize", actualizarFlecha);

    actualizarFlecha();
}
