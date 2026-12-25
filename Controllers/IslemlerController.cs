using Microsoft.AspNetCore.Mvc;
using GelirGiderApi.Models;

namespace GelirGiderApi.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class IslemlerController : ControllerBase
    {
        // Veritabanı yerine geçici liste
        private static List<Islem> _islemler = new List<Islem>()
        {
            new Islem { Id = 1, Baslik = "Burs", Tutar = 3000, Tur = "Gelir", Tarih = DateTime.Now },
            new Islem { Id = 2, Baslik = "Kahve", Tutar = 150, Tur = "Gider", Tarih = DateTime.Now }
        };

        // GET: api/Islemler -> Tüm kayıtları getirir
        [HttpGet]
        public IActionResult HepsiniGetir()
        {
            return Ok(_islemler);
        }

        // POST: api/Islemler -> Yeni gelir/gider ekler
        [HttpPost]
        public IActionResult Ekle(Islem yeniIslem)
        {
            yeniIslem.Id = _islemler.Count > 0 ? _islemler.Max(x => x.Id) + 1 : 1;
            yeniIslem.Tarih = DateTime.Now;
            _islemler.Add(yeniIslem);
            return Ok(yeniIslem);
        }

        // DELETE: api/Islemler/5 -> Verilen Id'deki kaydı siler
        [HttpDelete("{id}")]
        public IActionResult Sil(int id)
        {
            var silinecek = _islemler.FirstOrDefault(x => x.Id == id);
            if (silinecek == null) return NotFound();

            _islemler.Remove(silinecek);
            return Ok();
        }
    }
}
