/**
 * plik: main.ts
 * opis: glowny plik aplikacji, obsluga formularza..
 * etap: 3
 * tutaj sa funkcjonalnosci aplikacji np
 * sprawdzanie danych z formularza, dodawanie leku do listy, usuwanie leku z listy
 * pokazywanie komunikatow o bledach, oznaczenie waznosci lekow
 * usuwnaie pozycji
 */
import { Lek } from "./models/Lek.js";
import { walidujLek } from "./services/walidacja.js";
const nazwaInput = document.getElementById("nazwaInput");
const iloscInput = document.getElementById("iloscInput");
const dataInput = document.getElementById("dataInput");
const dodajButton = document.getElementById("dodajButton");
const listaLekow = document.getElementById("listaLekow");
const komunikat = document.getElementById("komunikat");
let leki = [];
let nastepneId = 1;
function odswiezListe() {
    listaLekow.innerHTML = "";
    for (const lek of leki) {
        listaLekow.appendChild(lek.render());
    }
}
dodajButton.addEventListener("click", () => {
    const blad = walidujLek(nazwaInput.value, iloscInput.value, dataInput.value);
    if (blad !== null) {
        komunikat.textContent = blad;
        komunikat.classList.remove("d-none");
        return;
    }
    komunikat.textContent = "";
    komunikat.classList.add("d-none");
    const lek = new Lek(nastepneId++, nazwaInput.value.trim(), Number(iloscInput.value), dataInput.value);
    leki.push(lek);
    odswiezListe();
    nazwaInput.value = "";
    iloscInput.value = "";
    dataInput.value = "";
});
listaLekow.addEventListener("click", (event) => {
    const cel = event.target;
    if (!cel.classList.contains("usun-btn")) {
        return;
    }
    const idDoUsuniecia = Number(cel.dataset.id);
    leki = leki.filter((lek) => lek.id !== idDoUsuniecia);
    odswiezListe();
});
