using System;
using System.Collections.Generic;
using System.Text;

// plik: Models/Zlecenie.cs
// opis: model zlecenia naprawy roweru
// etap: 3

namespace SerwisRowerowy.Models
{
    public class Zlecenie
    {
        public int Numer { get; set; }
        public string Klient { get; set; }
        public string Telefon { get; set; }
        public string Rower { get; set; }
        public string Opis { get; set; }
        public DateTime DataPrzyjecia { get; set; }

        public Zlecenie()
        {
        }
    }
}