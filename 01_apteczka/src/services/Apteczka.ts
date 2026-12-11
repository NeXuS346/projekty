/**
 * Plik: services/Apteczka.ts
 * Opis: lista lekow i operacje na niej
 * Etap: 4
 */

import { Lek } from "../models/Lek.js";

export type FiltrLekow = "wszystkie" | "przeterminowane" | "konczace" | "wazne";

/**
 * zarzadza lekami w apteczce - dodawanie, usuwanie, przyjmowanie dawki i filtrowanie
 */
export class Apteczka {
  private leki: Lek[] = [];
  private nastepneId = 1;

  dodaj(nazwa: string, ilosc: number, dataWaznosci: string): Lek {
    const nowyLek = new Lek(this.nastepneId++, nazwa, ilosc, dataWaznosci);
    this.leki.push(nowyLek);
    return nowyLek;
  }

  usun(id: number): boolean {
    const dlugoscPrzed = this.leki.length;
    this.leki = this.leki.filter((lek) => lek.id !== id);
    return this.leki.length < dlugoscPrzed;
  }

  getById(id: number): Lek | undefined {
    return this.leki.find((lek) => lek.id === id);
  }

  przyjmijDawke(id: number): boolean {
    const lek = this.getById(id);
    if (!lek || lek.ilosc <= 0) {
      return false;
    }
    lek.ilosc -= 1;
    return true;
  }

  getFiltered(filtr: string, dzis: Date): Lek[] {
    if (filtr === "przeterminowane") {
      return this.leki.filter((lek) => lek.status(dzis) === "przeterminowany");
    }
    if (filtr === "konczace") {
      return this.leki.filter((lek) => lek.status(dzis) === "konczy-sie");
    }
    if (filtr === "wazne") {
      return this.leki.filter((lek) => lek.status(dzis) !== "przeterminowany");
    }

    const wszystkie: Lek[] = [];
    for (const lek of this.leki) {
      wszystkie.push(lek);
    }
    return wszystkie;
  }
}