//trova elemento html  con id="campo-ricerca" e lo salva in "campo"
const campoRicerca = document.getElementById("campo-ricerca");

//ascolta il campo: ogni volta che scrivi una lettera, esegue la funzione
campoRicerca.addEventListener("input", function () {
    const testo = campoRicerca.value.toLowerCase();


    const cards = document.querySelectorAll(".menu-card");

    cards.forEach(function (card) {
        const nomePiatto = card.textContent.toLocaleLowerCase();

        if (nomePiatto.includes(testo)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });

});


// salva un solo piatto aggiungendolo fra i preferiti, se clicco il cuore sulla pizza e poi sulla pasta, la pizza viene sovrascritta
//seleziono tutti i btn cuore
const bottoniCuore = document.querySelectorAll(".btn-preferito");

bottoniCuore.forEach(function (bottone) {
    bottone.addEventListener("click", function () {
        //prima tolgo la classe 'attivo' a tutti i btn
        bottoniCuore.forEach(b => b.classList.remove("attivo"));
        //uso toggle x aggiungere/togliere una classe css
        bottone.classList.toggle("attivo");

        //prendo il nome del piatto 
        const nomePiatto = bottone.parentElement.querySelector("h3").textContent;

        //lo salvo dicendo al browser di ricordarlo
        localStorage.setItem("piattoPreferito", nomePiatto);
        console.log("Salvato nei preferiti: " + nomePiatto);
    });
});


