/**
 * Plik: main.ts
 * Opis: start aplikacji, obsluga formularza, filtra i listy lekow
 * Etap: 4
 * Zakres:
 * - sprawdzanie danych z formularza i dodawanie nowych lekow przez klase apteczka
 * - filtrowanie listy lekow i pokazywanie podsumowania wszystkich oraz przeterminowanych pozycji
 * - odejmowanie dawki po kliknieciu przycisku oraz usuwanie lekow z listy
 */
import { Apteczka } from "./services/Apteczka.js";
import { walidujLek } from "./services/walidacja.js";
const nazwaInput = document.getElementById("nazwaInput");
const iloscInput = document.getElementById("iloscInput");
const dataInput = document.getElementById("dataInput");
const dodajButton = document.getElementById("dodajButton");
const listaLekow = document.getElementById("listaLekow");
const komunikat = document.getElementById("komunikat");
const filtrSelect = document.getElementById("filtrSelect");
const podsumowanie = document.getElementById("podsumowanie");
const apteczka = new Apteczka();
function odswiezWidok() {
    const dzis = new Date();
    const przefiltrowane = apteczka.getFiltered(filtrSelect.value, dzis);
    listaLekow.innerHTML = "";
    for (const lek of przefiltrowane) {
        listaLekow.appendChild(lek.render());
    }
    const wszystkie = apteczka.getFiltered("wszystkie", dzis);
    const przeterminowane = apteczka.getFiltered("przeterminowane", dzis);
    podsumowanie.textContent = `Wszystkie leki: ${wszystkie.length} | Przeterminowane: ${przeterminowane.length}`;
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
    apteczka.dodaj(nazwaInput.value.trim(), Number(iloscInput.value), dataInput.value);
    odswiezWidok();
    nazwaInput.value = "";
    iloscInput.value = "";
    dataInput.value = "";
});
filtrSelect.addEventListener("change", () => {
    odswiezWidok();
});
listaLekow.addEventListener("click", (event) => {
    const cel = event.target;
    if (cel.classList.contains("dawka-btn")) {
        const id = Number(cel.dataset.id);
        apteczka.przyjmijDawke(id);
        odswiezWidok();
        return;
    }
    if (cel.classList.contains("usun-btn")) {
        const id = Number(cel.dataset.id);
        apteczka.usun(id);
        odswiezWidok();
    }
});
odswiezWidok();
