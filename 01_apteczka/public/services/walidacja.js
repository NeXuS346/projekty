/**
 * plik: services/walidacja.ts
 * opis: walidacja danych w formularzu
 * etap: 3
 */
/**
 * sprawdzanie, czy nazwa jest poprawna, to samo z iloscia, data waznosci i ewentualnie zwroci komunikat o bledzie lub null
 */
export function walidujLek(nazwa, ilosc, data) {
    if (nazwa.trim() === "") {
        return "Podaj nazwę leku.";
    }
    const liczba = Number(ilosc);
    if (ilosc.trim() === "" || !Number.isInteger(liczba) || liczba < 1 || liczba > 999) {
        return "Ilość musi być liczbą całkowitą od 1 do 999.";
    }
    if (data.trim() === "") {
        return "Podaj datę ważności.";
    }
    return null;
}
