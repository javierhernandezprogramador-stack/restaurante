document.addEventListener("DOMContentLoaded", function () {
    capturarReservacion();
});

function capturarReservacion() {
    const CANTIDAD_IMAGENES = 4;
    let reservaciones = [];

    for (let i = 1; i <= CANTIDAD_IMAGENES; i++) {
        reservaciones[i - 1] = document.querySelector('#reservacion' + i);

        reservaciones[i - 1].onclick = function () {
            mostrar(i);
        }

    }
}

function mostrar(i) {

    const imagen = document.createElement('IMG');
    imagen.src = `../img/reservacion${i}.webp`;
    imagen.alt = "Imagen reservacion";

    const modal = document.createElement('DIV');
    modal.classList.add('modal');

    modal.appendChild(imagen);

    const body = document.querySelector('body');
    body.classList.add('overflow-hidden');
    body.appendChild(modal);

    modal.onclick = cerrarModal;

}

function cerrarModal() {
    const modal = document.querySelector('.modal');
    const body = document.querySelector('body');

    modal.classList.add('fade-out');

    setTimeout(() => {
        modal?.remove();
        body.classList.remove('overflow-hidden'); //elimina la clase que quita el scroll
    }, 490);

}