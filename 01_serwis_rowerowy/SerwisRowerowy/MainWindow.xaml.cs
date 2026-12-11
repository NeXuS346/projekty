using System.Collections.ObjectModel;
using System.ComponentModel;
using System.Windows;
using SerwisRowerowy.Models;
using SerwisRowerowy.Services;
// plik: MainWindow.xaml.cs
// opis: obsluga zdarzen w glownym oknie i aktualizacja statusow
// etap: 4

namespace SerwisRowerowy
{
    public partial class MainWindow : Window
    {
        int nr = 1;
        ObservableCollection<Zlecenie> zlecenia = new ObservableCollection<Zlecenie>();

        public MainWindow()
        {
            InitializeComponent();
            dgZlecenia.ItemsSource = zlecenia;
            cmbStatus.ItemsSource = Enum.GetValues(typeof(StatusZlecenia));
            AktualizujPodsumowanie();
        }

        private void btnPrzyjmij_Click(object sender, RoutedEventArgs e)
        {
            if (!Walidator.CzyPoprawnyKlient(txtKlient.Text))
            {
                MessageBox.Show("Podaj poprawne dane klienta (min. 3 znaki).", "Błąd", MessageBoxButton.OK, MessageBoxImage.Warning);
                return;
            }

            if (!Walidator.CzyPoprawnyTelefon(txtTelefon.Text))
            {
                MessageBox.Show("Podaj poprawny numer telefonu (9 cyfr).", "Błąd", MessageBoxButton.OK, MessageBoxImage.Warning);
                return;
            }

            if (string.IsNullOrWhiteSpace(txtRower.Text))
            {
                MessageBox.Show("Podaj rower.", "Błąd", MessageBoxButton.OK, MessageBoxImage.Warning);
                return;
            }

            Zlecenie noweZlecenie = new Zlecenie
            {
                Numer = nr,
                Klient = txtKlient.Text.Trim(),
                Telefon = txtTelefon.Text.Trim(),
                Rower = txtRower.Text.Trim(),
                Opis = txtOpis.Text.Trim(),
                DataPrzyjecia = DateTime.Now,
                Status = StatusZlecenia.Przyjete
            };

            noweZlecenie.PropertyChanged += Zlecenie_PropertyChanged;
            zlecenia.Add(noweZlecenie);
            AktualizujPodsumowanie();

            txtKlient.Clear();
            txtTelefon.Clear();
            txtRower.Clear();
            txtOpis.Clear();

            MessageBox.Show($"Przyjęto zlecenie nr {nr}");
            nr++;
        }

        private void btnUsun_Click(object sender, RoutedEventArgs e)
        {
            if (dgZlecenia.SelectedItem is not Zlecenie wybraneZlecenie)
            {
                MessageBox.Show("Zaznacz zlecenie do usunięcia.", "Informacja", MessageBoxButton.OK, MessageBoxImage.Information);
                return;
            }

            MessageBoxResult wynik = MessageBox.Show($"Czy na pewno usunąć zlecenie nr {wybraneZlecenie.Numer}?", "Potwierdzenie", MessageBoxButton.YesNo, MessageBoxImage.Question);

            if (wynik == MessageBoxResult.Yes)
            {
                wybraneZlecenie.PropertyChanged -= Zlecenie_PropertyChanged;
                zlecenia.Remove(wybraneZlecenie);
                AktualizujPodsumowanie();
            }
        }

        private void Zlecenie_PropertyChanged(object? sender, PropertyChangedEventArgs e)
        {
            if (e.PropertyName == nameof(Zlecenie.Status))
            {
                AktualizujPodsumowanie();
            }
        }

        private void AktualizujPodsumowanie()
        {
            int nieodebrane = 0;
            foreach (Zlecenie z in zlecenia)
            {
                if (z.Status != StatusZlecenia.Odebrane)
                {
                    nieodebrane++;
                }
            }

            lblPodsumowanie.Content = $"Nieodebrane zlecenia: {nieodebrane}";
        }
    }
}