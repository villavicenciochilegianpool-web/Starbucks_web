// Validación de contraseña para la página de creación de cuenta.
document.addEventListener("DOMContentLoaded", function () {
    const password = document.getElementById("password");
    const verPassword = document.getElementById("verPassword");

    if (!password) return;

    password.addEventListener("input", function () {
        const valor = password.value;

        validar("longitud", valor.length >= 8);
        validar("mayuscula", /[A-Z]/.test(valor));
        validar("minuscula", /[a-z]/.test(valor));
        validar("numero", /[0-9]/.test(valor));
        validar("especial", /[^A-Za-z0-9]/.test(valor));
    });

    function validar(id, cumple) {
        const elemento = document.getElementById(id);
        if (!elemento) return;

        const icono = elemento.querySelector(".icono");
        if (!icono) return;

        if (cumple) {
            elemento.classList.remove("invalido");
            elemento.classList.add("valido");
            icono.textContent = "✔";
        } else {
            elemento.classList.remove("valido");
            elemento.classList.add("invalido");
            icono.textContent = "✖";
        }
    }

    if (verPassword) {
        verPassword.addEventListener("click", function () {
            if (password.type === "password") {
                password.type = "text";
                verPassword.textContent = "👁";
            } else {
                password.type = "password";
                verPassword.textContent = "👁";
            }
        });
    }
});
