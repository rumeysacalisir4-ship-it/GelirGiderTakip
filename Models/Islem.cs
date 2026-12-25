namespace GelirGiderApi.Models
{
    public class Islem
    {
        public int Id { get; set; }
        public string Baslik { get; set; } = "";
        public decimal Tutar { get; set; }
        public string Tur { get; set; } = ""; // "Gelir" veya "Gider"
        public DateTime Tarih { get; set; } = DateTime.Now;
    }
}
