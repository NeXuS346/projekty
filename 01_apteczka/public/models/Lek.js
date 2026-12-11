/**
 * plik: models/Lek.ts
 * opis: info o leku, dacie waznosci, wygladzie
 * etap: 3
 */
/**
 * info o leku, dacie waznosci i wyswietlaniu
 */
export class Lek {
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
    status(dzis) {
        //dokumentacja date: https://www.w3schools.com/js/js_dates.asp
        //date pobiera aktualna date i godziny, tworzyc taty i porownywac je ze soba
        const startDzis = new Date(dzis.getFullYear(), dzis.getMonth(), dzis.getDate());
        const czesciDaty = this.dataWaznosci.split("-");
        const rok = Number(czesciDaty[0]);
        const miesiac = Number(czesciDaty[1]);
        const dzien = Number(czesciDaty[2]);
        const dataLeku = new Date(rok, miesiac - 1, dzien);
        const msNaDzien = 1000 * 60 * 60 * 24;
        const roznicaDni = Math.round((dataLeku.getTime() - startDzis.getTime()) / msNaDzien);
        if (roznicaDni < 0) {
            return "przeterminowany";
        }
        if (roznicaDni <= 30) {
            return "konczy-sie";
        }
        return "ok";
    }
    render() {
        const div = document.createElement("div");
        div.className = "lek d-flex justify-content-between align-items-center border rounded bg-white p-2 mb-2";
        div.dataset.id = String(this.id);
        const lewaStrona = document.createElement("div");
        const tekstSpan = document.createElement("span");
        tekstSpan.textContent = `${this.nazwa} - ilość: ${this.ilosc}, ważny do: ${this.dataWaznosci} `;
        const aktualnyStatus = this.status(new Date());
        const plakietka = document.createElement("span");
        plakietka.classList.add("badge", "status");
        if (aktualnyStatus === "przeterminowany") {
            plakietka.classList.add("bg-danger");
            plakietka.textContent = "przeterminowany";
        }
        else if (aktualnyStatus === "konczy-sie") {
            plakietka.classList.add("bg-warning", "text-dark");
            plakietka.textContent = "kończy się";
        }
        else {
            plakietka.classList.add("bg-success");
            plakietka.textContent = "ok";
        }
        lewaStrona.appendChild(tekstSpan);
        lewaStrona.appendChild(plakietka);
        const przyciski = document.createElement("div");
        przyciski.className = "d-flex gap-1";
        const dawkaBtn = document.createElement("button");
        dawkaBtn.type = "button";
        dawkaBtn.className = "btn btn-sm btn-outline-secondary dawka-btn";
        dawkaBtn.dataset.id = String(this.id);
        dawkaBtn.textContent = "Weź dawkę";
        if (this.ilosc <= 0) {
            dawkaBtn.disabled = true;
        }
        const usunBtn = document.createElement("button");
        usunBtn.type = "button";
        usunBtn.className = "btn btn-sm btn-outline-danger usun-btn";
        usunBtn.dataset.id = String(this.id);
        usunBtn.textContent = "Usuń";
        przyciski.appendChild(dawkaBtn);
        przyciski.appendChild(usunBtn);
        div.appendChild(lewaStrona);
        div.appendChild(przyciski);
        return div;
    }
}
