namespace WeatherServer.Models
{
    public class OpenWeatherResponse
    {
        public string Name { get; set; } = "";
        public MainData Main { get; set; } = new();
        public List<WeatherData> Weather { get; set; } = new();
        public WindData Wind { get; set; } = new();
        public SysData Sys { get; set; } = new();
    }

    public class MainData
    {
        public double Temp { get; set; }
        public double Feels_Like { get; set; }
        public int Humidity { get; set; }
        public int Pressure { get; set; }
    }

    public class WeatherData
    {
        public string Description { get; set; } = "";
    }

    public class WindData
    {
        public double Speed { get; set; }
    }

    public class SysData
    {
        public string Country { get; set; } = "";
    }
}
