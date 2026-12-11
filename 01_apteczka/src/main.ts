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

const nazwaInput = document.getElementById("nazwaInput") as HTMLInputElement;
const iloscInput = document.getElementById("iloscInput") as HTMLInputElement;
const dataInput = document.getElementById("dataInput") as HTMLInputElement;
const dodajButton = document.getElementById("dodajButton") as HTMLButtonElement;
const listaLekow = document.getElementById("listaLekow") as HTMLDivElement;
const komunikat = document.getElementById("komunikat") as HTMLDivElement;
const filtrSelect = document.getElementById("filtrSelect") as HTMLSelectElement;
const podsumowanie = document.getElementById("podsumowanie") as HTMLDivElement;

const apteczka = new Apteczka();

function odswiezWidok(): void {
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

  apteczka.dodaj(
    nazwaInput.value.trim(),
    Number(iloscInput.value),
    dataInput.value
  );

  odswiezWidok();

  nazwaInput.value = "";
  iloscInput.value = "";
  dataInput.value = "";
});

filtrSelect.addEventListener("change", () => {
  odswiezWidok();
});

listaLekow.addEventListener("click", (event: MouseEvent) => {
  const cel = event.target as HTMLElement;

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