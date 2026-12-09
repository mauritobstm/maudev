
const enlaces = document.querySelectorAll(".nav-links a");
const pestañas = document.querySelectorAll(".tab-content");

enlaces.forEach(enlace => {

    enlace.addEventListener("click", function(event) {

        event.preventDefault();

        const destino = this.getAttribute("data-tab");

        cambiarPestana(destino);

    });

});


function cambiarPestana(nombre) {

    pestañas.forEach(pestaña => {
        pestaña.classList.remove("active");
    });

    enlaces.forEach(enlace => {
        enlace.classList.remove("active");
    });

    document.getElementById(nombre).classList.add("active");

    const enlaceActivo = document.querySelector(
        `[data-tab="${nombre}"]`
    );

    if (enlaceActivo) {
        enlaceActivo.classList.add("active");
    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}

// Permite abrir directamente una pestaña desde enlaces externos al portfolio.
const pestañaInicial = window.location.hash.slice(1);
if (pestañaInicial && document.getElementById(pestañaInicial)?.classList.contains("tab-content")) {
    cambiarPestana(pestañaInicial);
}
