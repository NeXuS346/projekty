using System;
using System.Collections.Generic;
using System.Text;

// plik: Models/StatusZlecenia.cs
// opis: statusy zlecenia naprawy roweru
// etap: 4

namespace SerwisRowerowy.Models
{
    public enum StatusZlecenia
    {
        Przyjete,
        WNaprawie,
        Gotowe,
        Odebrane
    }
}