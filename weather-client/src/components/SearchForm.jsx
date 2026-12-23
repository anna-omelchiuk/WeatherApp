import { useState } from 'react';

export default function SearchForm({ onSearch, loading }) {
  const [city, setCity] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    onSearch(city.trim());
  }

  return (
    <form className="input-group mb-3" onSubmit={handleSubmit}>
      <input
        type="text"
        className="form-control"
        placeholder="Введіть назву міста"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />
      <button type="submit" className="btn btn-primary" disabled={loading}>
        {loading ? 'Завантаження...' : 'Показати'}
      </button>
    </form>
  );
}