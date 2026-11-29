
// Carrusel "Lo que tienes que saber sobre Starbucks"

const knowTrack = document.getElementById("knowTrack");
const knowCards = Array.from(document.querySelectorAll(".know-card"));
const knowPrev = document.getElementById("knowPrev");
const knowNext = document.getElementById("knowNext");
const knowDots = document.getElementById("knowDots");

let knowIndex = 0;

// Crear puntos del carrusel
knowCards.forEach((_, index) => {

    const dot = document.createElement("button");

    dot.type = "button";
    dot.setAttribute("aria-label", `Mostrar tarjeta ${index + 1}`);

    dot.addEventListener("click", () => {
        knowIndex = index;
        updateKnowSlider();
    });

    knowDots.appendChild(dot);

});

// Actualizar carrusel
function updateKnowSlider() {

    if (!knowCards.length) return;

    const cardWidth = knowCards[0].getBoundingClientRect().width;
    const gap = parseFloat(getComputedStyle(knowTrack).gap) || 0;

    const maxIndex = Math.max(0, knowCards.length - 1);

    knowIndex = Math.max(0, Math.min(knowIndex, maxIndex));

    knowTrack.style.transform =
        `translateX(-${knowIndex * (cardWidth + gap)}px)`;

    Array.from(knowDots.children).forEach((dot, index) => {

        dot.classList.toggle("active", index === knowIndex);

    });

}

// Botón siguiente
knowNext.addEventListener("click", () => {

    knowIndex = (knowIndex + 1) % knowCards.length;

    updateKnowSlider();

});

// Botón anterior
knowPrev.addEventListener("click", () => {

    knowIndex = (knowIndex - 1 + knowCards.length) % knowCards.length;

    updateKnowSlider();

});

// Actualizar al cambiar tamaño de pantalla
window.addEventListener("resize", updateKnowSlider);

updateKnowSlider();


// --------------------------------------------------
// Flip cards: tarjetas que se voltean al presionar +
// --------------------------------------------------

document.querySelectorAll(".flip-card").forEach(card => {

    const buttons = card.querySelectorAll(".plus-btn");

    buttons.forEach(button => {

        button.addEventListener("click", event => {

            event.stopPropagation();

            card.classList.toggle("flipped");

        });

    });

    // Teclado: Enter o espacio
    card.addEventListener("keydown", event => {

        if (
            event.target === card &&
            (event.key === "Enter" || event.key === " ")
        ) {

            event.preventDefault();

            card.classList.toggle("flipped");

        }

    });

});


// --------------------------------------------------
// Pasos de "Acumular estrellas es fácil"
// --------------------------------------------------

// Información de cada paso
const stepData = [

    {
        title: "TODO EMPIEZA CON TU BEBIDA FAVORITA",

        text: "Elige tu café, un postre o sandwich favorito en cualquier tienda Starbucks que visites.",

        image: "img/Rewars/how-it-works_step-1.png",

        color: "#006241"
    },

    {
        title: "MUESTRA TU APP Y PAGA",

        text: "Antes de pagar, abre tu app y muestra tu código QR en caja. Cada compra suma estrellas automáticamente.",

        image: "img/Rewars/how-it-works_step-2.png",

        color: "#f2dc55"
    },

    {
        title: "ACUMULA RECOMPENSAS",

        text: "Si pagas con tu Starbucks Card, gana estrellas más rápido y desbloquea más recompensas.",

        image: "img/Rewars/how-it-works_step-3.png",

        color: "#006241"
    },

    {
        title: "CADA VISITA CUENTA",

        text: "Cada compra te acerca a nuevas recompensas. Disfruta lo que más te gusta con Starbucks Rewards.",

        image: "img/Rewars/how-it-works_step-4.png",

        color: "#9bb85d"
    }

];


// Elementos HTML
const stepTabs = document.querySelectorAll(".step-tab");

const stepPanel = document.getElementById("stepPanel");

const stepTitle = document.getElementById("stepTitle");

const stepText = document.getElementById("stepText");

const stepImage = document.getElementById("stepImage");


// Función para mostrar cada paso
function showStep(index) {

    // Obtener información del paso seleccionado
    const step = stepData[index];

    // Cambiar título
    stepTitle.textContent = step.title;

    // Cambiar descripción
    stepText.textContent = step.text;

    // Cambiar imagen
    stepImage.src = step.image;

    // Cambiar color del panel
    stepPanel.style.backgroundColor = step.color;


    // Cambiar apariencia del texto según el fondo
    if (index === 1) {

        stepTitle.style.color = "#20483b";
        stepText.style.color = "#20483b";

    } else if (index === 3) {

        stepTitle.style.color = "#203e31";
        stepText.style.color = "#203e31";

    } else {

        stepTitle.style.color = "#f4d84c";
        stepText.style.color = "#ffffff";

    }


    // Activar el botón del paso seleccionado
    stepTabs.forEach((tab, tabIndex) => {

        const activo = tabIndex === index;

        tab.classList.toggle("active", activo);

        tab.setAttribute("aria-selected", activo ? "true" : "false");

    });

}


// Detectar clic en cada paso
stepTabs.forEach(tab => {

    tab.addEventListener("click", () => {

        const index = Number(tab.dataset.step);

        showStep(index);

    });

});


// Mostrar el primer paso al cargar la página
showStep(0);
