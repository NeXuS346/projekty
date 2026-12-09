using System.Text;
using System.Windows;
using System.Windows.Controls;
using System.Windows.Data;
using System.Windows.Documents;
using System.Windows.Input;
using System.Windows.Media;
using System.Windows.Media.Imaging;
using System.Windows.Navigation;
using System.Windows.Shapes;

namespace SerwisRowerowy
{
    public partial class MainWindow : Window
    {
        private int nr = 1;

        public MainWindow()
        {
            InitializeComponent();
        }

        private void btnPrzyjmij_Click(object sender, RoutedEventArgs e)
        {
            if (string.IsNullOrWhiteSpace(txtKlient.Text) || string.IsNullOrWhiteSpace(txtRower.Text))
            {
                MessageBox.Show("Podaj klienta i rower!", "Błąd", MessageBoxButton.OK, MessageBoxImage.Warning);
                return;
            }

            lstZlecenia.Items.Add($"#{nr} | {txtKlient.Text} ({txtTelefon.Text}) - {txtRower.Text}: {txtOpis.Text}");

            txtKlient.Clear();
            txtTelefon.Clear();
            txtRower.Clear();
            txtOpis.Clear();

            MessageBox.Show($"Przyjęto zlecenie nr {nr}");
            nr++;
        }
    }
}