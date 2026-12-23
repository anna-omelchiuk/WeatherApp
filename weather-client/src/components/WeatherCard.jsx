export default function WeatherCard({ weather }) {
  return (
    <div className="card">
      <div className="card-header">
        {weather.city}, {weather.country}
      </div>
      <div className="card-body">
        <h3 className="card-title">{Math.round(weather.temperature)} C</h3>
        <p className="card-text">{weather.description}</p>
      </div>
      <ul className="list-group list-group-flush">
        <li className="list-group-item">Відчувається як: {Math.round(weather.feelsLike)} C</li>
        <li className="list-group-item">Вологість: {weather.humidity} %</li>
        <li className="list-group-item">Тиск: {weather.pressure} гПа</li>
        <li className="list-group-item">Вітер: {weather.windSpeed} м/с</li>
      </ul>
    </div>
  );
}