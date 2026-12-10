// plik: MainWindow.xaml.cs
// opis: obsluga zdarzen w glownym oknie
// etap: 3

using System.Collections.ObjectModel;
using System.Windows;
using SerwisRowerowy.Models;
using SerwisRowerowy.Services;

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
                DataPrzyjecia = DateTime.Now
            };

            zlecenia.Add(noweZlecenie);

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
                zlecenia.Remove(wybraneZlecenie);
            }
        }
    }
}