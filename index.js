const fondo = document.querySelector("#fondo");
const lavadora = document.querySelector("#lavadora");
const cesta = document.querySelector("#cesta");
let cambios = 0;
lavadora.addEventListener('dragleave', (e) => {
    const intervalo = setInterval(function () {
        if (cambios === 0) {
            lavadora.src = "imgs/lavadoraestado2.png";
            cesta.src = "imgs/cestaSinRopa.png";
            cambios = 1;
        } else if (cambios === 1) {
            lavadora.src = "imgs/lavadoraestado3.png";
            cambios = 2;
        } else if (cambios === 2) {
            lavadora.src = "imgs/lavadoraestado4.png";
            cambios = 3;
        } else if (cambios === 3) {
            lavadora.src = "imgs/lavadoraestado5.png";
            cambios = 4;
        } else if (cambios === 4) {
            lavadora.src = "imgs/lavadoraestado1.png";
            fondo.src = "imgs/FondoRopaLavada.png";
            cambios = 5;
        } else if (cambios === 5) {
            fondo.src = "imgs/FondoNormal.png";
            cesta.src = "imgs/cestaConRopa.png";
            lavadora.style.left = "80%";
            clearInterval(intervalo);
        }
    }, 2000)
})