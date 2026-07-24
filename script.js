const cards = document.querySelectorAll(".card img");
const visor = document.getElementById("visor");
const imagenGrande = document.getElementById("imagenGrande");
const cerrar = document.getElementById("cerrar");

cards.forEach(img => {
    img.addEventListener("click", () => {
        imagenGrande.src = img.src;
        visor.style.display = "flex";
    });
});

cerrar.addEventListener("click", () => {
    visor.style.display = "none";
});

visor.addEventListener("click", (e) => {
    if(e.target === visor){
        visor.style.display = "none";
    }
});