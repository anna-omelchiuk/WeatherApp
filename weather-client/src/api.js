const baseUri = 'https://localhost:7101/api/weather';

export async function getWeather(city) {
  const response = await fetch(`${baseUri}?city=${encodeURIComponent(city)}`, {
    method: 'GET',
    headers: { Accept: 'application/json' }
  });

  if (response.ok === true) {
    return { weather: await response.json(), errors: [] };
  }

  const errorData = await response.json().catch(() => null);
  const errors = [];

  if (errorData) {
    if (errorData.errors?.City) errors.push(...errorData.errors.City);
    if (errorData.City) errors.push(...errorData.City);
    if (errorData.message) errors.push(errorData.message);
  }

  if (errors.length === 0) errors.push(`Помилка запиту: ${response.status}`);

  return { weather: null, errors };
}