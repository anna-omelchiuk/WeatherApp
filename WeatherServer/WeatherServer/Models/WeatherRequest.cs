using System.ComponentModel.DataAnnotations;

namespace WeatherServer.Models
{
    public class WeatherRequest
    {
        [Required(ErrorMessage = "Вкажіть назву міста")]
        [StringLength(100, MinimumLength = 2, ErrorMessage = "Назва міста має містити від 2 до 100 символів")]
        public string City { get; set; } = "";
    }
}
