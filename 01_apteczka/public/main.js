"use strict";
const nazwaInput = document.getElementById("nazwaInput");
const iloscInput = document.getElementById("iloscInput");
const dataInput = document.getElementById("dataInput");
const dodajButton = document.getElementById("dodajButton");
const listaLekow = document.getElementById("listaLekow");
class Lek {
    id;
    nazwa;
    ilosc;
    dataWaznosci;
    constructor(id, nazwa, ilosc, dataWaznosci) {
        this.id = id;
        this.nazwa = nazwa;
        this.ilosc = ilosc;
        this.dataWaznosci = dataWaznosci;
    }
    render() {
        const div = document.createElement("div");
        div.className = "lek";
        div.textContent = `${this.nazwa} - ilość: ${this.ilosc}, ważny do: ${this.dataWaznosci}`;
        return div;
    }
}
const leki = [];
let nastepneId = 1;
function odswiezListe() {
    listaLekow.innerHTML = "";
    for (const lek of leki) {
        listaLekow.appendChild(lek.render());
    }
}
dodajButton.addEventListener("click", () => {
    const lek = new Lek(nastepneId++, nazwaInput.value, Number(iloscInput.value), dataInput.value);
    leki.push(lek);
    odswiezListe();
    nazwaInput.value = "";
    iloscInput.value = "";
    dataInput.value = "";
});
