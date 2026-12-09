document.addEventListener("DOMContentLoaded", () => {
    const imagenes = [...document.querySelectorAll(".imagen-principal, .galeria img")];
    if (!imagenes.length) return;

    const lightbox = document.createElement("div");
    lightbox.className = "lightbox";
    lightbox.setAttribute("role", "dialog");
    lightbox.setAttribute("aria-modal", "true");
    lightbox.setAttribute("aria-label", "Galería de imágenes");
    lightbox.hidden = true;
    lightbox.innerHTML = `
        <button class="lightbox-boton lightbox-cerrar" type="button" aria-label="Cerrar imagen">&times;</button>
        <button class="lightbox-boton lightbox-anterior" type="button" aria-label="Imagen anterior">&#8249;</button>
        <img class="lightbox-imagen" alt="">
        <button class="lightbox-boton lightbox-siguiente" type="button" aria-label="Imagen siguiente">&#8250;</button>
        <span class="lightbox-contador" aria-live="polite"></span>
    `;
    document.body.append(lightbox);

    const imagenAmpliada = lightbox.querySelector(".lightbox-imagen");
    const contador = lightbox.querySelector(".lightbox-contador");
    const botonCerrar = lightbox.querySelector(".lightbox-cerrar");
    let indiceActual = 0;

    function mostrarImagen(indice) {
        indiceActual = (indice + imagenes.length) % imagenes.length;
        const imagen = imagenes[indiceActual];
        imagenAmpliada.src = imagen.currentSrc || imagen.src;
        imagenAmpliada.alt = imagen.alt;
        contador.textContent = `${indiceActual + 1} / ${imagenes.length}`;
    }

    function abrir(indice) {
        mostrarImagen(indice);
        lightbox.hidden = false;
        document.body.style.overflow = "hidden";
        botonCerrar.focus();
    }

    function cerrar() {
        lightbox.hidden = true;
        document.body.style.overflow = "";
        imagenes[indiceActual].focus?.();
    }

    imagenes.forEach((imagen, indice) => {
        imagen.tabIndex = 0;
        imagen.setAttribute("role", "button");
        imagen.setAttribute("aria-label", `Abrir imagen ${indice + 1} de ${imagenes.length}`);
        imagen.addEventListener("click", () => abrir(indice));
        imagen.addEventListener("keydown", (event) => {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                abrir(indice);
            }
        });
    });

    botonCerrar.addEventListener("click", cerrar);
    lightbox.querySelector(".lightbox-anterior").addEventListener("click", () => mostrarImagen(indiceActual - 1));
    lightbox.querySelector(".lightbox-siguiente").addEventListener("click", () => mostrarImagen(indiceActual + 1));
    lightbox.addEventListener("click", (event) => {
        if (event.target === lightbox) cerrar();
    });
    document.addEventListener("keydown", (event) => {
        if (lightbox.hidden) return;
        if (event.key === "Escape") cerrar();
        if (event.key === "ArrowLeft") mostrarImagen(indiceActual - 1);
        if (event.key === "ArrowRight") mostrarImagen(indiceActual + 1);
    });
});
