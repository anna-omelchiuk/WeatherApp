using Microsoft.AspNetCore.Mvc;
using System.Net;
using WeatherServer.Models;

namespace WeatherServer.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class WeatherController : ControllerBase
    {
        private const string ApiKey = "79260c4598097e0806c976898888740d";

        [HttpGet]
        public async Task<ActionResult<WeatherDTO>> Get([FromQuery] WeatherRequest request)
        {
            if (request.City.Any(char.IsDigit))
                ModelState.AddModelError("City", "Назва міста не повинна містити цифр");

            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            string url = $"https://api.openweathermap.org/data/2.5/weather?q={request.City}&appid={ApiKey}&units=metric&lang=ua";

            try
            {
                var client = new HttpClient();
                var response = await client.GetAsync(url);

                if (response.StatusCode == HttpStatusCode.NotFound)
                    return NotFound(new { message = "Місто не знайдено" });

                if (response.StatusCode == HttpStatusCode.Unauthorized)
                    return StatusCode(500, new { message = "Неправильний API-ключ на сервері" });

                if (!response.IsSuccessStatusCode)
                    return StatusCode(502, new { message = "Сервіс погоди повернув помилку" });

                var data = await response.Content.ReadFromJsonAsync<OpenWeatherResponse>();

                if (data == null || data.Weather.Count == 0)
                    return NotFound(new { message = "Дані про погоду відсутні" });

                return ToDTO(data);
            }
            catch (HttpRequestException)
            {
                return StatusCode(503, new { message = "Немає зв'язку із сервісом погоди" });
            }
            catch (TaskCanceledException)
            {
                return StatusCode(504, new { message = "Сервіс погоди не відповідає" });
            }
        }

        private static WeatherDTO ToDTO(OpenWeatherResponse data) => new WeatherDTO
        {
            City = data.Name,
            Country = data.Sys.Country,
            Temperature = data.Main.Temp,
            FeelsLike = data.Main.Feels_Like,
            Description = data.Weather[0].Description,
            Humidity = data.Main.Humidity,
            Pressure = data.Main.Pressure,
            WindSpeed = data.Wind.Speed
        };
    }
}
