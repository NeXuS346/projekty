using System;
using System.Collections.Generic;
using System.Text;

// plik: Services/Walidator.cs
// opis: sprawdzanie danych z formularza przyjęcia
// etap: 3

namespace SerwisRowerowy.Services
{
    /// <summary>
    /// sprawdzanie poprawnoscid danych i nr klienta
    /// </summary>
    public static class Walidator
    {
        /// <summary>
        /// sprwadza czy sa minimum3  znaki bez spacji na brzegach
        /// </summary>
        public static bool CzyPoprawnyKlient(string? klient)
        {
            if (string.IsNullOrEmpty(klient))
            {
                return false;
            }

            string przyciety = klient.Trim();
            return przyciety.Length >= 3;
        }

        /// <summary>
        /// sprawdza czy nr ma 9 cyfr po usunieciu spacji
        /// </summary>
        public static bool CzyPoprawnyTelefon(string? telefon)
        {
            if (string.IsNullOrWhiteSpace(telefon))
            {
                return false;
            }

            string bezSpacji = telefon.Replace(" ", "");
            if (bezSpacji.Length != 9)
            {
                return false;
            }

            foreach (char znak in bezSpacji)
            {
                if (!char.IsDigit(znak))
                {
                    return false;
                }
            }

            return true;
        }
    }
}