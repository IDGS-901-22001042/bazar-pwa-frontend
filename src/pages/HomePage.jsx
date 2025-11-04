// src/pages/HomePage.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function HomePage() {
  const [query, setQuery] = useState("");
  const navigate = useNavigate(); // Hook para redirigir

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      // Redirige a la página de resultados [cite: 51]
      navigate(`/items?search=${query}`);
    }
  };

  return (
    <div className="page home-page">
      <h1>Bazar Online</h1>

      {/* Formulario de búsqueda [cite: 4] */}
      <form onSubmit={handleSearch} className="search-form">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Busca tu producto..."
        />
        <button type="submit">Buscar</button>
      </form>
    </div>
  );
}

export default HomePage;
