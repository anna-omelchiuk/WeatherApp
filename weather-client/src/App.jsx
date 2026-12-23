import { useState } from 'react';
import { getWeather } from './api.js';
import SearchForm from './components/SearchForm.jsx';
import ErrorList from './components/ErrorList.jsx';
import WeatherCard from './components/WeatherCard.jsx';

export default function App() {
  const [weather, setWeather] = useState(null);
  const [errors, setErrors] = useState([]);
  const [loading, setLoading] = useState(false);

  async function search(city) {
    setLoading(true);
    setWeather(null);
    setErrors([]);

    try {
      const result = await getWeather(city);
      setWeather(result.weather);
      setErrors(result.errors);
    } catch {
      setErrors(['Сервер недоступний. Перевірте, чи запущений WeatherServer.']);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container mt-4" style={{ maxWidth: 500 }}>
      <h2 className="mb-3">Поточна погода</h2>
      <SearchForm onSearch={search} loading={loading} />
      <ErrorList errors={errors} />
      {weather && <WeatherCard weather={weather} />}
    </div>
  );
}