using System;
using System.Collections.Generic;
using System.Text;

// plik: Models/Zlecenie.cs
// opis: model zlecenia z powiadamianiem o zmianie statusu
// etap: 4

using System.ComponentModel;

namespace SerwisRowerowy.Models
{
    public class Zlecenie : INotifyPropertyChanged
    {
        private StatusZlecenia status = StatusZlecenia.Przyjete;

        public int Numer { get; set; }
        public string Klient { get; set; }
        public string Telefon { get; set; }
        public string Rower { get; set; }
        public string Opis { get; set; }
        public DateTime DataPrzyjecia { get; set; }

        public StatusZlecenia Status
        {
            get { return status; }
            set
            {
                if (status != value)
                {
                    status = value;
                    OnPropertyChanged(nameof(Status));
                }
            }
        }

        public event PropertyChangedEventHandler? PropertyChanged;

        public Zlecenie()
        {
        }

        private void OnPropertyChanged(string nazwaWlasciwosci)
        {
            PropertyChanged?.Invoke(this, new PropertyChangedEventArgs(nazwaWlasciwosci));
        }
    }
}